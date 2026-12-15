# 01: Read a seeded daily edition

**What to build:** Start locally without credentials and see a persisted, dated Today feed, including its empty state.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] From a clean local setup, one startup command after setup opens the reader experience against persisted synthetic data without an API key or live network requests.
- [ ] Today shows the editorial date, actual count and compact rows with title, speaker, event, duration, description and allowed thumbnail and views. A short edition has no filler.
- [ ] A day awaiting publication is distinguishable from a published empty edition. Neither silently substitutes yesterday’s edition.
- [ ] The feed remains legible on mobile and desktop, works from the keyboard and follows the system theme with a persisted manual override.
- [ ] A Playwright smoke journey with real local PostgreSQL verifies populated and empty states after reload. Run it with accessibility, type and migration checks locally and in CI within the free allowance.
