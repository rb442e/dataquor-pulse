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
  const profiles = directory.locator(".expert-grid");
  await expect(
    profiles.getByRole("link", { name: "Matt Pocock" }),
  ).toHaveAttribute("href", "/experts/matt-pocock");
  await expect(
    profiles.getByRole("link", { name: "François Chollet" }),
  ).toHaveAttribute("href", "/experts/francois-chollet");
  await expect(profiles.locator("article")).toHaveCount(18);
  await expect(directory).toContainText(
    "AI coding workflows, agent skills, software engineering",
  );
  await expect(
    page.getByRole("link", { name: "Experts", exact: true }),
  ).toBeVisible();
});

test("the Experts directory filters curated videos across profiles", async ({
  page,
}) => {
  await page.goto("/experts");

  const filters = page.getByRole("group", { name: "Filter expert videos" });
  const results = page.getByRole("region", { name: "Expert video results" });
  await expect(results.getByRole("article")).toHaveCount(9);

  await filters.getByLabel("Expert").selectOption("barry-zhang");
  await expect(results.getByRole("article")).toHaveCount(2);
  await filters.getByLabel("Topic / category").selectOption("Skills & MCP");
  await filters.getByLabel("Channel / event").selectOption("AI Engineer");
  await filters.getByLabel("Maximum duration (minutes)").fill("20");
  await expect(results.getByRole("article")).toHaveCount(1);
  await expect(
    results.getByText("Don't Build Agents, Build Skills Instead"),
  ).toBeVisible();

  await filters.getByRole("button", { name: "Reset filters" }).click();
  await expect(results.getByRole("article")).toHaveCount(9);
  await expect(filters.getByLabel("Published from")).toBeDisabled();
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
  await expect(page.getByLabel("Expert")).toBeFocused();
  for (const width of [1280, 375, 320]) {
    await page.setViewportSize({ width, height: 812 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
  }
  await page.locator(".expert-grid").getByRole("link", { name: "Matt Pocock" }).focus();
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL("/experts/matt-pocock");
  for (const width of [1280, 375, 320]) {
    await page.setViewportSize({ width, height: 812 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBe(width);
  }
});

test("an expert without matching videos sees the empty catalog state", async ({
  page,
}) => {
  await page.goto("/experts/harrison-chase");

  await expect(
    page.getByRole("heading", { level: 1, name: "Harrison Chase" }),
  ).toBeVisible();
  await expect(page.getByText("0 videos", { exact: true })).toBeVisible();
  await expect(page.getByText(/existing Featured list order/)).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "No verified playable videos" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "No videos for Harrison Chase are in the verified catalog or the current Featured collection yet.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Back to Experts" }),
  ).toHaveAttribute("href", "/experts");
  await page.goto("/experts/harrison-chase?q=agents&category=AI%20Coding");
  await expect(
    page.getByRole("link", { name: "Reset filters" }),
  ).toHaveAttribute("href", "/experts/harrison-chase");
  await expect(
    page.getByRole("heading", { name: "No videos match these filters" }),
  ).toHaveCount(0);
});

test("an expert profile shows already-featured talks when no expert archive exists", async ({
  page,
}) => {
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Player loaded</p>" }),
  );
  await page.goto("/experts/matt-pocock");

  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(page.getByRole("article").nth(0)).toContainText(
    "Full Walkthrough: Workflow for AI Coding",
  );
  await expect(page.getByRole("article").nth(1)).toContainText(
    "Software Fundamentals Matter More Than Ever",
  );
  await expect(page.getByText(/existing Featured list order/)).toBeVisible();
  await page
    .getByRole("link", {
      name: "Watch Full Walkthrough: Workflow for AI Coding",
    })
    .click();
  await expect(page).toHaveURL(/\/experts\/matt-pocock\?watch=0/);
  await expect(page.locator(".watch-player iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www.youtube-nocookie.com\/embed\/-QFHIoCo-Ko\?/,
  );
});

test("expert recommendations switch the in-app player to the chosen talk", async ({
  page,
}) => {
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Player loaded</p>" }),
  );
  await page.goto("/experts/dex-horthy?watch=1");
  await expect(page.locator(".watch-player iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www.youtube-nocookie.com\/embed\/OU0iA4Xo3Xw\?/,
  );

  const related = page.getByRole("complementary", { name: "Related videos" });
  await expect(
    related.locator(".recommendation-thumb svg.lucide-play"),
  ).toHaveCount(1);
  await related
    .getByRole("link", {
      name: /No Vibes Allowed: Solving Hard Problems in Complex Codebases/,
    })
    .click();

  await expect(page).toHaveURL("/experts/dex-horthy?watch=0");
  await expect(page.locator(".watch-player iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www.youtube-nocookie.com\/embed\/rmvDxxNubIg\?/,
  );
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
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Player loaded</p>" }),
  );
  await page.goto("/experts/andrej-karpathy");

  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(
    page.getByRole("link", {
      name: "Watch From Vibe Coding to Agentic Engineering",
    }),
  ).toBeVisible();
  await expect(
    page.locator(".watch-player iframe, .watch-player video"),
  ).toHaveCount(0);
  await page
    .getByRole("link", {
      name: "Watch From Vibe Coding to Agentic Engineering",
    })
    .click();
  await expect(page).toHaveURL("/experts/andrej-karpathy?watch=0");
  await expect(page.locator(".watch-player iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www.youtube-nocookie.com\/embed\/96jN2OCOfLs\?/,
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
