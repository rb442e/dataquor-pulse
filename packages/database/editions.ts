import { date, jsonb, pgTable } from "drizzle-orm/pg-core";

import type { Talk } from "../edition.ts";

export const editions = pgTable("editions", {
  day: date("day").primaryKey(),
  talks: jsonb("talks").$type<Talk[]>().notNull(),
});

export function easternDay(now: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
