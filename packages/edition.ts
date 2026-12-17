import { z } from "zod";

const youtubeId = z.string().regex(/^[a-zA-Z0-9_-]{11}$/);
const playback = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("youtube"), id: youtubeId }),
  z.object({ kind: z.literal("link"), id: youtubeId }),
  z.object({
    kind: z.literal("local"),
    src: z.string().regex(/^\/[a-z-]+\.webm$/),
  }),
  z.object({ kind: z.literal("unavailable") }),
]);

export const talk = z.object({
  title: z.string(),
  playback: playback.optional(),
  level: z.string().optional(),
  published: z.iso.date().optional(),
  publishedAt: z.iso.datetime().optional(),
  presented: z.iso.date().optional(),
  description: z.string(),
  speaker: z.string(),
  event: z.string(),
  duration: z.string(),
  category: z.string(),
  thumbnail: z
    .string()
    .regex(/^\/[a-z0-9-]+\.svg$/)
    .nullable(),
  views: z.number().int().nonnegative().nullable(),
  viewsCheckedAt: z.iso.datetime().optional(),
});

export type Talk = z.infer<typeof talk>;

const dailyEditionLimitValue = process.env.RADAR_DAILY_EDITION_LIMIT ?? "30";
export const dailyEditionLimit = Number(dailyEditionLimitValue);
if (
  !/^\d+$/.test(dailyEditionLimitValue) ||
  !Number.isSafeInteger(dailyEditionLimit) ||
  dailyEditionLimit < 1
) {
  throw new Error("RADAR_DAILY_EDITION_LIMIT must be a positive integer");
}

export const today = z.object({
  day: z.iso.date(),
  talks: z.array(talk).max(dailyEditionLimit).nullable(),
});
