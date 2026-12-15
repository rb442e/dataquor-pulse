import { date, jsonb, pgTable, pgSchema } from "drizzle-orm/pg-core";

import type { Talk } from "../edition.ts";

const columns = () => ({
  day: date("day").primaryKey(),
  talks: jsonb("talks").$type<Talk[]>().notNull(),
});

export const editions = pgTable("editions", columns());
export const testEditions = pgSchema("radar_test").table("editions", columns());
export function easternDay(now: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
