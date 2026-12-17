# 01: Curate ranked expert videos

**What to build:** Add the verified local expert catalog and deterministic
selection logic for each expert's most recent eligible videos.

**Blocked by:** None

**Status:** ready-for-agent

- [x] Define the eighteen requested expert profiles and source-linked video
  record schema. Populate only candidates whose metadata passes verification.
- [x] Exclude unverified, unavailable, duplicate, nontechnical or
  rights-uncertain records. Do not retrieve transcripts, call the YouTube Data
  API, or create unsupported descriptions or view counts.
- [x] Require each included video to have a verified public watch page and
  playable official embedded player. Exclude private, removed, restricted,
  embed-disabled or otherwise unplayable videos; record the verification with
  its source.
- [x] Select up to ten videos per expert, newest-first by verified publication
  date with deterministic title and video ID tie-breakers. Preserve the
  category cap; bypass only the per-speaker cap for an expert-focused list.
- [x] Return fewer than ten when the verified eligible supply or category cap
  requires it. Never fill gaps with unranked or synthetic videos.
- [x] Add focused tests for newest-first date ordering, tie-breaking, the
  ten-video limit, duplicate IDs, category limits and short lists, including
  exclusion of records without verified public watch pages or embedded
  playback.

## Comments

- Selection now returns up to ten newest-first records and preserves the
  four-per-category cap. Candidate research is in progress; the catalog stays
  empty for any expert until source, quality, rights and in-app playback checks
  pass.
