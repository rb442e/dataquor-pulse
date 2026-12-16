# 01: Curate ranked expert videos

**What to build:** Add the verified local expert catalog and deterministic
selection logic for each expert's most recent eligible videos.

**Blocked by:** None

**Status:** ready-for-agent

- [ ] Define the eighteen requested expert profiles and source-linked video
  records. Verify title, speaker, uploader, video ID, publication date,
  duration and primary category from primary sources; record evidence in a
  research note. Include permitted original view counts when verifiable.
- [ ] Exclude unverified, unavailable, duplicate, nontechnical or
  rights-uncertain records. Do not retrieve transcripts, call the YouTube Data
  API, or create unsupported descriptions or view counts.
- [ ] Select up to five videos per expert using the existing eligibility rules.
  Prefer the 7/14/30-day publication windows in order, then widen to older
  archive records as needed. Rank by permitted raw views when verified; if
  unavailable, rank the entire expert collection newest-first by publication
  date and label the basis rather than mixing ranking methods. Use
  deterministic tie-breakers. Preserve the category cap; bypass only the
  per-speaker cap for an expert-focused list.
- [ ] Return fewer than five when the verified eligible supply is insufficient.
  Never fill gaps with unranked or synthetic videos.
- [ ] Add focused tests for date-window expansion, descending view-count order,
  newest-first fallback, tie-breaking, duplicate IDs, category limits and
  short lists.

## Comments
