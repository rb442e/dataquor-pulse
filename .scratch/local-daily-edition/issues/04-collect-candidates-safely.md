# 04: Collect candidates safely

**What to build:** Run a fixture-backed collection, inspect results and retry a failure without duplicate candidates.

**Blocked by:** 03 Approve a trusted source

**Status:** ready-for-agent

- [ ] A local run collects allowed identifying details, speakers, dates, duration and provenance from an approved synthetic source. Inactive or unauthorized sources incur no requests.
- [ ] The editor sees the run state, candidate list, skipped entries with reasons and any failed source. Deterministic exclusions such as a flagged Short never advance to review.
- [ ] Retry after an interruption preserves successful work. Repeated collection of the same upload updates the existing candidate without duplicating it.
- [ ] Integration and browser tests simulate a partial failure, a retry and denied rights. A denied operation leaves no restricted data behind.
