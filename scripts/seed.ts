import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import {
  connect,
  local,
  native,
  nativeBin,
} from "../packages/database/connection.ts";
import { easternDay, editions } from "../packages/database/editions.ts";
import { talks } from "./fixtures.ts";

if (native) {
  const data = local + "postgres";
  const socket = local + "socket";
  mkdirSync(socket, { recursive: true, mode: 0o700 });
  if (!existsSync(data + "/PG_VERSION")) {
    execFileSync(nativeBin + "initdb", [
      "-D",
      data,
      "-U",
      "radar",
      "--auth-host=reject",
      "--auth-local=trust",
      "--locale=C",
      "-E",
      "UTF8",
    ]);
  }
  if (!existsSync(data + "/postmaster.pid")) {
    execFileSync(nativeBin + "pg_ctl", [
      "-D",
      data,
      "-l",
      local + "pg.log",
      "-o",
      `-h '' -k '${socket}'`,
      "-w",
      "start",
    ]);
  }
} else if (!process.env.DATABASE_URL) {
  execFileSync("docker", ["compose", "up", "-d", "--wait", "database"], {
    stdio: "inherit",
  });
}

const test = process.argv.includes("--test");
const db = connect(test);
try {
  if (test) await db.$client.query("CREATE SCHEMA IF NOT EXISTS radar_test");
  const migration = readFileSync(
    new URL("../packages/database/001-editions.sql", import.meta.url),
    "utf8",
  );
  await db.$client.query(migration);
  const day = test ? "2026-12-15" : easternDay(new Date());
  await db.insert(editions).values({ day, talks }).onConflictDoNothing();
  console.log("Local edition ready for", day);
} finally {
  await db.$client.end();
}
