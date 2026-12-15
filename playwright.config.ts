import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: {
    baseURL: "http://127.0.0.1:3131",
    channel:
      process.env.PW_CHANNEL ??
      (process.platform === "darwin" ? "chrome" : undefined),
    trace: "retain-on-failure",
  },
  webServer: [
    {
      command:
        "node --import tsx scripts/seed.ts --test && node --import tsx apps/api/server.ts",
      port: 4141,
      env: { NODE_ENV: "test" },
    },
    {
      command: "cd apps/web && node_modules/.bin/next dev -H 127.0.0.1 -p 3131",
      port: 3131,
      env: { NEXT_TELEMETRY_DISABLED: "1", RADAR_API: "http://127.0.0.1:4141" },
    },
  ],
});
