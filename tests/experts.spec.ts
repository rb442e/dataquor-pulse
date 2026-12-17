import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the Experts directory lists all approved profiles and expertise", async ({
  page,
}) => {
  await page.goto("/experts");

  const directory = page.getByRole("main");
  await expect(
    directory.getByRole("heading", { name: "Experts" }),
  ).toBeVisible();
  await expect(
    directory.getByRole("link", { name: /Matt Pocock/ }),
  ).toHaveAttribute("href", "/experts/matt-pocock");
  await expect(
    directory.getByRole("link", { name: /François Chollet/ }),
  ).toHaveAttribute("href", "/experts/francois-chollet");
  await expect(directory.locator("article")).toHaveCount(18);
  await expect(directory).toContainText(
    "AI coding workflows, agent skills, software engineering",
  );
  await expect(
    page.getByRole("link", { name: "Experts", exact: true }),
  ).toBeVisible();
});

test("the directory and empty profile state meet accessibility checks", async ({
  page,
}) => {
  for (const route of ["/experts", "/experts/matt-pocock"]) {
    await page.goto(route);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  }
});

test("the directory and expert routes work at mobile width with keyboard input", async ({
  page,
}) => {
  await page.goto("/experts");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Dataquor AI Radar home" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("radio", { name: "System" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Today" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Experts", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Matt Pocock/ })).toBeFocused();
  await page.setViewportSize({ width: 320, height: 680 });
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL("/experts/matt-pocock");
  for (const width of [1280, 375, 320]) {
    await page.setViewportSize({ width, height: 812 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
  }
});

test("an expert profile reports its real count and ranking basis when empty", async ({
  page,
}) => {
  await page.goto("/experts/matt-pocock");

  await expect(
    page.getByRole("heading", { level: 1, name: "Matt Pocock" }),
  ).toBeVisible();
  await expect(page.getByText("0 videos", { exact: true })).toBeVisible();
  await expect(
    page.getByText("Newest first by verified publication date"),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "No verified playable videos" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "The curated catalog has no videos for Matt Pocock that meet the verification and in-app playback requirements yet.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Back to Experts" }),
  ).toHaveAttribute("href", "/experts");
  await page.goto("/experts/matt-pocock?q=agents&category=AI%20Coding");
  await expect(
    page.getByRole("link", { name: "Reset filters" }),
  ).toHaveAttribute("href", "/experts/matt-pocock");
  await expect(
    page.getByRole("heading", { name: "No videos match these filters" }),
  ).toHaveCount(0);
});

test("expert filters and browser history retain the selected profile", async ({
  page,
}) => {
  await page.goto("/experts/matt-pocock?q=agents&category=AI%20Coding");
  const search = page.getByRole("searchbox", { name: "Search talks" });
  await expect(search).toHaveValue("agents");

  await search.fill("workflow");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL(
    /\/experts\/matt-pocock\?category=AI(?:\+|%20)Coding&q=workflow/,
  );
  await page.goBack();
  await expect(page).toHaveURL(
    "/experts/matt-pocock?q=agents&category=AI%20Coding",
  );
  await expect(search).toHaveValue("agents");

  await page
    .getByRole("navigation", { name: "Filter by topic" })
    .getByRole("link", { name: "All" })
    .click();
  await expect(page).toHaveURL("/experts/matt-pocock?q=agents");

  await search.fill("workflow");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(page).toHaveURL("/experts/matt-pocock?q=workflow");
  await page.goBack();
  await expect(page).toHaveURL("/experts/matt-pocock?q=agents");
  await expect(
    page.getByRole("heading", { level: 1, name: "Matt Pocock" }),
  ).toBeVisible();
  await expect(search).toHaveValue("agents");
  await page.goBack();
  await expect(page).toHaveURL(
    "/experts/matt-pocock?q=agents&category=AI%20Coding",
  );
});

test("expert results never offer records without verified in-app playback", async ({
  page,
}) => {
  const popups: string[] = [];
  page.on("popup", (popup) => popups.push(popup.url()));
  await page.goto("/experts/andrej-karpathy");

  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(
    page.locator(".watch-player iframe, .watch-player video"),
  ).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Open in YouTube" })).toHaveCount(
    0,
  );
  expect(popups).toEqual([]);
});

test("unknown expert routes do not fall back to another collection", async ({
  page,
}) => {
  const response = await page.goto("/experts/not-an-expert");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("article")).toHaveCount(0);
});
