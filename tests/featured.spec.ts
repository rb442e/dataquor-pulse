import { expect, test } from "@playwright/test";
import { featured } from "../apps/web/app/featured";

test("Featured talks shows 30 unique YouTube videos", async ({ page }) => {
  const youtubeIds = featured.map((talk) =>
    talk.playback?.kind === "youtube" ? talk.playback.id : undefined,
  );
  expect(featured).toHaveLength(30);
  expect(youtubeIds).not.toContain(undefined);
  expect(new Set(youtubeIds).size).toBe(30);

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Featured talks" }),
  ).toBeVisible();
  await expect(page.getByText("30 videos", { exact: true })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(30);
});
