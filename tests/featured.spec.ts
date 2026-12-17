import { expect, test } from "@playwright/test";
import { featured } from "../apps/web/app/featured";
import { sortTalksNewestFirst } from "../apps/web/app/search";

test("sorts videos by publication time descending and leaves undated videos last", () => {
  const withMetadata = (
    title: string,
    publishedAt?: string,
    published?: string,
  ) => ({
    ...featured[0],
    title,
    publishedAt,
    published,
  });
  const sorted = sortTalksNewestFirst([
    withMetadata("Older timestamp", "2025-12-15T13:05:00Z"),
    withMetadata("Undated"),
    withMetadata("Date-only", undefined, "2026-11-30"),
    withMetadata("Fallback date", "not-a-date", "2026-12-01"),
    withMetadata("Newest timestamp", "2026-12-15T13:05:00Z"),
  ]);

  expect(sorted.map((talk) => talk.title)).toEqual([
    "Newest timestamp",
    "Fallback date",
    "Date-only",
    "Older timestamp",
    "Undated",
  ]);
});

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
  await expect(page.getByRole("status")).toContainText(
    "run ./scripts/setup-youtube-api.sh",
  );
  await expect(page.getByText("30 videos", { exact: true })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(30);
});
