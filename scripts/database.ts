import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { native, local, nativeBin } from "../packages/database/connection.ts";
export function startDatabase() {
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
}
