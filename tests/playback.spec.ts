import { expect, test } from "@playwright/test";
import { connect } from "../packages/database/connection";
import { testEditions } from "../packages/database/editions";
import { talks } from "../scripts/fixtures";
import { eq } from "drizzle-orm";
import { featured } from "../apps/web/app/featured";

test("a selected talk opens one player beside related videos", async ({
  page,
}) => {
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<p>Player loaded</p>" }),
  );
  await page.goto("/");
  await page
    .getByRole("link", {
      name: "Watch Full Walkthrough: Workflow for AI Coding",
    })
    .click();

  await expect(page).toHaveURL(/watch=0/);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Full Walkthrough: Workflow for AI Coding",
    }),
  ).toBeVisible();
  await expect(page.locator(".watch-player iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www.youtube-nocookie.com\/embed\/-QFHIoCo-Ko\?/,
  );
  await expect(page.locator("dialog")).toHaveCount(0);
  await expect(
    page.locator(".watch-layout iframe, .watch-layout video"),
  ).toHaveCount(1);
  const related = page.getByRole("complementary", { name: "Related videos" });
  await expect(related.getByRole("listitem")).toHaveCount(featured.length - 1);
  await expect(
    related.locator(".recommendation-thumb svg.lucide-play"),
  ).toHaveCount(featured.length - 1);
  await expect(
    related.getByRole("link", {
      name: /Full Walkthrough: Workflow for AI Coding/,
    }),
  ).toHaveCount(0);
  await expect(
    page.frameLocator(".watch-player iframe").getByText("Player loaded"),
  ).toBeVisible();
  const sourceLink = page.getByRole("link", { name: "Open in YouTube" });
  await expect(sourceLink).toHaveAttribute(
    "href",
    "https://www.youtube.com/watch?v=-QFHIoCo-Ko",
  );
  await expect(sourceLink).not.toHaveAttribute("target");

  await related
    .getByRole("link", { name: /How We Build Effective Agents/ })
    .click();
  await expect(page).toHaveURL(/watch=1/);
  await expect(page.locator(".watch-player iframe")).toHaveAttribute(
    "src",
    /^https:\/\/www.youtube-nocookie.com\/embed\/D7_ipDqhtwk\?/,
  );
  await expect(
    page.locator(".watch-layout iframe, .watch-layout video"),
  ).toHaveCount(1);
  await page.setViewportSize({ width: 375, height: 812 });
  await expect
    .poll(() =>
      page
        .locator(".watch-layout")
        .evaluate(
          (element) =>
            getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/)
              .length,
        ),
    )
    .toBe(1);
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBe(375);
});

test("offline samples omit persisted records without in-app playback", async ({
  page,
}) => {
  const youtubeRequests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).hostname.includes("youtube")) {
      youtubeRequests.push(request.url());
    }
  });
  await page.goto("/?view=samples");

  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(page.locator(".watch-player video")).toHaveCount(0);
  await expect(page.locator(".watch-player iframe")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "No playable videos" }),
  ).toBeVisible();
  expect(youtubeRequests).toEqual([]);
});

test("collections omit videos without in-app playback", async ({ page }) => {
  const db = connect(true);
  const day = eq(testEditions.day, "2026-12-15");
  const editionTalks = [
    {
      ...talks[0],
      playback: { kind: "link" as const, id: "D7_ipDqhtwk" },
      published: "2026-12-15",
      presented: "2025-10-20",
    },
    { ...talks[1], playback: { kind: "unavailable" as const } },
    {
      ...talks[2],
      playback: { kind: "local" as const, src: "/graph.webm" },
    },
  ];
  try {
    await db.update(testEditions).set({ talks: editionTalks }).where(day);
    await page.goto("/?view=samples");
    await expect(page.getByRole("article")).toHaveCount(1);
    await expect(
      page.getByRole("article").getByText(talks[2].title),
    ).toBeVisible();
    await expect(page.getByText(talks[0].title)).toHaveCount(0);
    await expect(page.getByText(talks[1].title)).toHaveCount(0);

    await page.getByRole("link", { name: talks[2].title, exact: true }).click();
    await expect(page.locator(".watch-player video")).toBeVisible();
    await expect(page.locator(".watch-player iframe")).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Open in YouTube" }),
    ).toHaveCount(0);
  } finally {
    await db.update(testEditions).set({ talks }).where(day);
    await db.$client.end();
  }
});

test("video cards show relative publication age below the thumbnail", async ({
  page,
}) => {
  const db = connect(true);
  const day = eq(testEditions.day, "2026-12-15");
  const published = new Date();
  published.setUTCDate(published.getUTCDate() - 40);
  const cardTalk = {
    ...talks[0],
    views: null,
    published: published.toISOString().slice(0, 10),
    playback: { kind: "local" as const, src: "/graph.webm" },
  };

  try {
    await db
      .update(testEditions)
      .set({ talks: [cardTalk] })
      .where(day);
    await page.goto("/?view=samples");

    const article = page.getByRole("article");
    await expect(article.locator(".cover + .video-metadata")).toHaveCount(1);
    await expect(article.locator(".video-metadata time")).toHaveText("1mo ago");
    for (const width of [1280, 375]) {
      await page.setViewportSize({ width, height: 812 });
      const coverBottom = await article
        .locator(".cover")
        .evaluate((element) => element.getBoundingClientRect().bottom);
      const metadataTop = await article
        .locator(".video-metadata")
        .evaluate((element) => element.getBoundingClientRect().top);
      expect(metadataTop).toBeGreaterThanOrEqual(coverBottom);
      if (width === 1280) {
        const descriptionBottom = await article
          .locator(".copy p")
          .evaluate((element) => element.getBoundingClientRect().bottom);
        const speakerTop = await article
          .locator(".details")
          .evaluate((element) => element.getBoundingClientRect().top);
        expect(speakerTop - descriptionBottom).toBeLessThanOrEqual(16);
      }
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBe(width);
    }
  } finally {
    await db.update(testEditions).set({ talks }).where(day);
    await db.$client.end();
  }
});
