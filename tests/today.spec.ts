import { test, expect } from "@playwright/test";
import { connect } from "../packages/database/connection";
import { testEditions as editions } from "../packages/database/editions";
import { talks } from "../scripts/fixtures";
import AxeBuilder from "@axe-core/playwright";

test("Today omits persisted talks without in-app playback after reload", async ({
  page,
}) => {
  await page.goto("/?view=samples");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Today", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("Tuesday, December 15, 2026")).toBeVisible({
    timeout: 2000,
  });
  await expect(page.getByText("0 videos", { exact: true })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "No playable videos" }),
  ).toBeVisible();
});

test("an unpublished day stays distinct from a published edition with zero talks", async ({
  page,
}) => {
  const db = connect(true);
  try {
    await db.delete(editions);
    await db.insert(editions).values({ day: "2026-12-14", talks });
    await page.goto("/?view=samples");
    await expect(page.getByText("Awaiting publication")).toBeVisible({
      timeout: 2000,
    });
    await expect(page.getByRole("article")).toHaveCount(0);
    await db.insert(editions).values({ day: "2026-12-15", talks: [] });
    await page.reload();
    await expect(page.getByText("No selections today")).toBeVisible();
    await expect(page.getByText("0 videos")).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(0);
  } finally {
    await db.delete(editions);
    await db.insert(editions).values({ day: "2026-12-15", talks });
    await db.$client.end();
  }
});

test("desktop content aligns closely with the navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const navigationRight = await page
    .locator(".app-navigation")
    .evaluate((navigation) => navigation.getBoundingClientRect().right);
  const contentLeft = await page
    .locator("main.wrap")
    .evaluate((main) => main.getBoundingClientRect().left);

  expect(contentLeft - navigationRight).toBeLessThanOrEqual(32);
});

test("the responsive reader follows system colors and remembers a keyboard override", async ({
  page,
}, testInfo) => {
  const external: string[] = [];
  page.on("request", (req) => {
    if (
      /^https?:/.test(req.url()) &&
      new URL(req.url()).hostname !== "127.0.0.1"
    )
      external.push(req.url());
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/?view=samples");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark", {
    timeout: 2000,
  });
  await expect(page.getByRole("radio", { name: "System" })).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Dataquor AI Radar home" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("searchbox", { name: "Search talks" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Search" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("radio", { name: "System" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Today" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Experts" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("radio", { name: "System" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Light" })).toBeChecked();
  await page.reload();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await expect(page.getByRole("radio", { name: "Light" })).toBeChecked();
  for (const [width, height] of [
    [1280, 900],
    [375, 812],
    [320, 680],
  ]) {
    await page.setViewportSize({ width, height });
    if (width === 375) await page.getByRole("radio", { name: "Dark" }).click();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
    await page.screenshot({
      path: testInfo.outputPath(`today-${width}.png`),
      fullPage: true,
    });
  }
  expect(external).toEqual([]);
});

test("the public contract describes the edition returned to the reader", async ({
  request,
}) => {
  const api = "http://127.0.0.1:4141";
  const contract = await request.get(api + "/openapi.json");
  expect(contract.ok()).toBe(true);
  const { paths } = await contract.json();
  expect(
    paths["/editions/today"].get.responses["200"].content["application/json"]
      .schema.required,
  ).toEqual(["day", "talks"]);
  const response = await request.get(api + "/editions/today");
  expect(response.headers()["x-request-id"]).toBeTruthy();
  expect(await response.json()).toMatchObject({
    day: "2026-12-15",
    talks: expect.any(Array),
  });
});
