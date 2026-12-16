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

test("offline samples play one local video with related talks beside it", async ({
  page,
}) => {
  const youtubeRequests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).hostname.includes("youtube")) {
      youtubeRequests.push(request.url());
    }
  });
  await page.goto("/?view=samples");
  await page
    .getByRole("link", {
      name: "Building agents that recover from failure",
      exact: true,
    })
    .click();

  await expect(page.locator(".watch-player video")).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Related videos" }),
  ).toBeVisible();
  await expect(
    page.locator(".watch-layout iframe, .watch-layout video"),
  ).toHaveCount(1);
  await expect
    .poll(() =>
      page
        .locator(".watch-player video")
        .evaluate((video) => (video as HTMLVideoElement).currentTime),
    )
    .toBeGreaterThan(0);
  await expect(page.locator(".watch-player video")).toHaveCount(1);
  expect(youtubeRequests).toEqual([]);
});

test("restricted videos keep their source permissions and unknown dates", async ({
  page,
}) => {
  const db = connect(true);
  const day = eq(testEditions.day, "2026-12-15");
  try {
    await db
      .update(testEditions)
      .set({
        talks: [
          {
            ...talks[0],
            playback: { kind: "link", id: "D7_ipDqhtwk" },
            published: "2026-12-15",
            presented: "2025-10-20",
          },
          { ...talks[1], playback: { kind: "unavailable" } },
        ],
      })
      .where(day);
    await page.goto("/?view=samples");
    await page.getByRole("link", { name: talks[0].title, exact: true }).click();
    const firstDetails = page.locator(".watch-content");
    await expect(firstDetails.getByText("2026-12-15")).toBeVisible();
    await expect(
      firstDetails.getByText("2025-10-20 · Earlier recording"),
    ).toBeVisible();
    await expect(
      firstDetails.getByRole("link", { name: "Open in YouTube" }),
    ).toHaveCount(1);
    await expect(
      firstDetails.locator(".watch-player video, iframe"),
    ).toHaveCount(0);

    await page
      .getByRole("complementary", { name: "Related videos" })
      .getByRole("link", { name: new RegExp(talks[1].title) })
      .click();
    await expect(page.getByText("Recording unavailable")).toBeVisible();
    await expect(page.locator(".watch-content")).toContainText("Unknown");
    await expect(
      page.locator(".watch-content").getByText("Unknown"),
    ).toHaveCount(2);
    await expect(
      page.locator(".watch-player iframe, .watch-player video"),
    ).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Open in YouTube" }),
    ).toHaveCount(0);
  } finally {
    await db.update(testEditions).set({ talks }).where(day);
    await db.$client.end();
  }
});
