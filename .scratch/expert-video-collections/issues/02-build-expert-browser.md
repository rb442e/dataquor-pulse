# 02: Build the expert browser

**What to build:** Add an Experts directory and per-expert results view that
uses the curated catalog, current filters and in-app player.

**Blocked by:** 01 Curate ranked expert videos

**Status:** ready-for-agent

- [ ] Add an accessible Experts navigation entry and directory showing the
  eighteen requested experts and their expertise.
- [ ] Across all collections, do not list records without in-app playback;
  exclude link-only and unavailable videos.
- [ ] Selecting an expert opens a shareable profile route with the actual count
  and up to five videos in catalog ranking order, with the ranking basis
  identified. Unknown profiles do not fall back to the full Featured
  collection.
- [ ] Reuse keyword and topic filters within the selected expert's results;
  preserve expert, query and category in links and browser history.
- [ ] Opening a result uses the existing single in-app player and related-video
  list. Back navigation restores the selected expert and filters.
- [ ] Only catalog entries verified playable in the official embedded player
  are offered; playback stays in the app with no popup or fallback video.
- [ ] Verify desktop and mobile layouts, keyboard navigation, empty/short
  results, and the route with focused Playwright tests.

## Comments
