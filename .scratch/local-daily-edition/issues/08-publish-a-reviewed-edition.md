# 08: Publish a reviewed edition

**What to build:** Release a reviewed selection at 6 AM Eastern while running. Keep Today stable on retry or when views change.

**Blocked by:** 06 Identify repeat presentations, 07 Preview a bounded edition

**Status:** ready-for-agent

- [ ] An editor can confirm a preview after duplicate resolution. Suppressed entries and unreviewed candidates cannot be released. A pending or absent approval is visible.
- [ ] While the scheduler runs, a reviewed selection becomes visible at 6 AM US Eastern on weekdays and weekends. Verify both sides of daylight saving changes with a controlled clock.
- [ ] Concurrent or repeated attempts yield one edition per Eastern date. Later views, new uploads and reader filters do not change published membership or ordering.
- [ ] A Playwright journey with real PostgreSQL follows source approval, collection, candidate review and confirmation through to a separate reader viewing Today. Repeating the run does not duplicate the edition.
