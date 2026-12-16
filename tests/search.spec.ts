import { expect, test } from "@playwright/test";
import { featured } from "../apps/web/app/featured";

test("header search filters talks and keeps the selected collection", async ({
  page,
}) => {
  await page.goto("/?view=samples");
  await expect(page.getByRole("banner")).toContainText("Dataquor AI Radar");
  const search = page.getByRole("searchbox", { name: "Search talks" });
  await search.fill("Mira Chen");
  await page.getByRole("button", { name: "Search" }).click();

  await expect(page).toHaveURL(/view=samples/);
  await expect(page).toHaveURL(/q=Mira(?:\+|%20)Chen/);
  await expect(search).toHaveValue("Mira Chen");
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("article")).toContainText(
    "Building agents that recover from failure",
  );

  await page
    .getByRole("link", {
      name: "Building agents that recover from failure",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/watch=0/);
  await expect(
    page.getByRole("searchbox", { name: "Search talks" }),
  ).toHaveValue("Mira Chen");
});

test("topic chips filter a collection and search reports no matches", async ({
  page,
}) => {
  await page.goto("/");
  const topics = page.getByRole("navigation", { name: "Filter by topic" });
  await expect(topics.getByRole("link")).toHaveCount(
    new Set(featured.map((talk) => talk.category)).size + 1,
  );
  await topics.getByRole("link", { name: "AI Coding Engineering" }).click();
  await expect(page).toHaveURL(/category=AI(?:\+|%20)Coding/);
  await expect(page.getByRole("article")).toHaveCount(
    featured.filter((talk) => talk.category === "AI Coding Engineering").length,
  );

  await topics.getByRole("link", { name: "All" }).click();
  await expect(page.getByRole("article")).toHaveCount(featured.length);

  const search = page.getByRole("searchbox", { name: "Search talks" });
  await search.fill("no matching talk exists");
  await page.getByRole("button", { name: "Search" }).click();
  await expect(
    page.getByRole("heading", { name: "No talks found" }),
  ).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(0);
});
