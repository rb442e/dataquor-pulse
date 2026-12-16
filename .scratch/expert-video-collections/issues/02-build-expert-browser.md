# 02: Build the expert browser

**What to build:** Add an Experts directory and per-expert results view that
uses the curated catalog, current filters and in-app player.

**Blocked by:** 01 Curate ranked expert videos

**Status:** ready-for-agent

- [x] Add an accessible Experts navigation entry and directory showing the
  eighteen requested experts and their expertise.
- [x] Across all collections, do not list records without in-app playback;
  exclude link-only and unavailable videos.
- [x] Selecting an expert opens a shareable profile route with the actual count
  and up to five videos in catalog ranking order, with the ranking basis
  identified. Unknown profiles do not fall back to the full Featured
  collection.
- [x] Reuse keyword and topic filters within the selected expert's results;
  preserve expert, query and category in links and browser history.
- [x] Opening a result uses the existing single in-app player and related-video
  list. Back navigation restores the selected expert and filters.
- [x] Only catalog entries verified playable in the official embedded player
  are offered; playback stays in the app with no popup or fallback video.
- [x] Verify desktop and mobile layouts, keyboard navigation, empty/short
  results, and the route with focused Playwright tests.

## Comments

- Implemented in `feature/expert-browser`. The approved expert catalog currently
  has no verified playable records, so profiles show a factual zero count and a
  catalog-specific empty state; no placeholder cards are rendered. Filtered
  no-match results have a distinct reset action and explanation. The user
  explicitly approved shipping these empty states.
