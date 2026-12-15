import { z } from "zod";

export const talk = z.object({
  title: z.string(),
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
});

export type Talk = z.infer<typeof talk>;

export const today = z.object({
  day: z.iso.date(),
  talks: z.array(talk).max(15).nullable(),
});
