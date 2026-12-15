import { readFileSync } from "node:fs";
import { startDatabase } from "./database.ts";
import { connect } from "../packages/database/connection.ts";
import {
  easternDay,
  editions,
  testEditions,
} from "../packages/database/editions.ts";
import { talks } from "./fixtures.ts";

startDatabase();
const test = process.argv.includes("--test");
const db = connect(test);
try {
  if (test) await db.$client.query("CREATE SCHEMA IF NOT EXISTS radar_test");
  const migration = readFileSync(
    new URL("../packages/database/001-editions.sql", import.meta.url),
    "utf8",
  );
  await db.$client.query(migration);
  const day = easternDay(new Date(process.env.RADAR_TEST_TIME ?? Date.now()));
  if (test) {
    await db
      .insert(testEditions)
      .values({ day, talks })
      .onConflictDoUpdate({ target: testEditions.day, set: { talks } });
  } else {
    await db.insert(editions).values({ day, talks }).onConflictDoNothing();
  }
  console.log(JSON.stringify({ event: "edition.ready", day, test }));
} finally {
  await db.$client.end();
}
