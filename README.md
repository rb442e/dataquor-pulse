# Dataquor AI Radar

Ticket 01 delivers a local Today feed with five synthetic presentations. All speakers, counts and events are examples. The illustrations and fonts load locally. No Google account, YouTube requests, Ollama model or API credentials are required.

## Run

Use Node 22 and pnpm 10. The launcher looks for project-local pnpm, then pnpm on PATH, then Corepack. Use an available Docker Compose runtime or a dedicated local PostgreSQL instance. Installing dependencies and fetching the database image require network access on the first setup.

```sh
./pnpmw run setup
./pnpmw dev
```

Visit [Today](http://127.0.0.1:3000). The API runs on loopback port 4040. Stop the reader and API with Ctrl+C. Setup and startup both apply the idempotent migration and insert today's sample in US Eastern time only if that date has no edition. The reader distinguishes a published empty selection from a missing edition.

### Open Today on your phone

The web app listens on the local network so a phone on the same trusted Wi-Fi
can open it. Start `./pnpmw dev` on your Mac, then find its Wi-Fi address:

```sh
ipconfig getifaddr en0
```

On the phone, open `http://<Mac-IP-address>:3000`, replacing the placeholder
with the address printed by the command. Keep the Mac and app running. If
macOS asks, allow incoming connections on your private network. Do not expose
port 3000 through your router or use this unauthenticated development app on
public Wi-Fi. The API remains accessible only from the Mac itself.

Set `RADAR_DAILY_EDITION_LIMIT` to a positive integer to change the maximum number of videos in a daily edition; it defaults to `30`. Set the same value for the reader and API. For example: `RADAR_DAILY_EDITION_LIMIT=40 ./pnpmw dev`.

### Database options

- Default on a fresh checkout: Compose starts PostgreSQL 17 with pgvector on loopback port 55439. Stop with `docker compose stop database`. The volume persists.
- To supply your own local database, export `DATABASE_URL` pointing to a dedicated development database before setup. The role must be able to create tables and a test schema. Never use a shared or production database.
- On the original Apple Silicon workspace, a locally installed `@embedded-postgres/darwin-arm64` under `.local/node_modules` is detected automatically when no URL is set. It runs on a private Unix socket with storage under `.local/postgres`. Stop it with `.local/node_modules/@embedded-postgres/darwin-arm64/native/bin/pg_ctl -D .local/postgres stop`. This optional binary and its data are outside Git.

### YouTube publication time and view count

The reader can use the official YouTube Data API for publication timestamps
and the selected video's current view count. Without a key, the reader stays
playable and offline; it shows a setup notice instead of inventing metadata.
Featured talks are sorted newest-first by publication timestamp, with older
videos kept at the bottom.
The app requests publication timestamps for curated video IDs and requests
view statistics only for the video currently open in the player. It does not
persist API responses or calculate comparisons.

To configure a local key, run `./scripts/setup-youtube-api.sh`. The wizard
stores it in the ignored `apps/web/.env.local`, never in the browser or CI.
Google Cloud steps may change; the wizard links to the official console. Use
only the default YouTube Data API quota, stop if the console requires paid
billing, and do not request paid quota. `videos.list` costs one quota unit and
accepts up to 50 IDs; the default allocation for most endpoints is 10,000
units per day. Restart `./pnpmw dev` after setup. Browser tests explicitly run
without a key and make no YouTube Data API calls.

## Verify

Setup builds the reader for offline startup. Run `./pnpmw build` after web changes. Stop the development server before starting browser tests. macOS uses installed Chrome by default. On other platforms install Chromium with `./pnpmw exec playwright install chromium`. Set `PW_CHANNEL=chromium` to use Playwright Chromium on macOS.

```sh
./pnpmw verify
```

This runs formatting, strict type checks, the production build and Playwright with axe. The browser suite uses ports 3131 and 4141 and real PostgreSQL. The `radar_test` schema is reserved for disposable test data. Screenshots are in `test-results`. CI repeats the migration before verification. For private GitHub repositories the workflow is disabled unless `FREE_CI_CONFIRMED` is set to `true` after confirming a free allowance with paid usage disabled.

See the [spec](.scratch/local-daily-edition/spec.md), [tickets](.scratch/local-daily-edition/issues/) and [project guide](docs/dataquor-ai-radar.md).
