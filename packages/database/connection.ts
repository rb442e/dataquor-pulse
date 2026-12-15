import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

export const local = fileURLToPath(new URL("../../.local/", import.meta.url));
export const nativeBin =
  local + "node_modules/@embedded-postgres/darwin-arm64/native/bin/";
export const native =
  !process.env.DATABASE_URL && existsSync(nativeBin + "pg_ctl");

export function connect(test = false) {
  const pool = new pg.Pool({
    ...(native
      ? { host: local + "socket", user: "radar", database: "postgres" }
      : {
          connectionString:
            process.env.DATABASE_URL ??
            "postgres://radar:radar@127.0.0.1:55439/radar",
        }),
    options: test ? "-c search_path=radar_test" : "-c search_path=public",
    connectionTimeoutMillis: 5000,
  });
  return drizzle(pool);
}
