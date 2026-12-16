import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { dailyEditionLimit, today } from "../packages/edition";
import { connect } from "../packages/database/connection";
import { testEditions } from "../packages/database/editions";
import { talks } from "../scripts/fixtures";

test("daily editions honor the configured video limit", async ({ page }) => {
  const day = "2026-12-15";
  const atLimit = Array.from({ length: dailyEditionLimit }, (_, index) => ({
    ...talks[0],
    title: `${talks[0].title} ${index + 1}`,
  }));
  const overLimit = [...atLimit, talks[1]];

  expect(today.safeParse({ day, talks: atLimit }).success).toBe(true);
  expect(today.safeParse({ day, talks: overLimit }).success).toBe(false);

  const db = connect(true);
  let originalTalks: typeof talks = [];
  let hadOriginal = false;
  try {
    const [original] = await db
      .select()
      .from(testEditions)
      .where(eq(testEditions.day, day));
    if (original) {
      originalTalks = original.talks;
      hadOriginal = true;
    }
    await db
      .insert(testEditions)
      .values({ day, talks: atLimit })
      .onConflictDoUpdate({
        target: testEditions.day,
        set: { talks: atLimit },
      });
    const stored = await db
      .select()
      .from(testEditions)
      .where(eq(testEditions.day, day));
    expect(stored[0].talks).toHaveLength(dailyEditionLimit);
    await page.goto("/?view=samples");
    await expect(page.getByRole("article")).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "No playable videos" }),
    ).toBeVisible();
  } finally {
    if (hadOriginal) {
      await db
        .update(testEditions)
        .set({ talks: originalTalks })
        .where(eq(testEditions.day, day));
    } else {
      await db.delete(testEditions).where(eq(testEditions.day, day));
    }
    await db.$client.end();
  }
});
