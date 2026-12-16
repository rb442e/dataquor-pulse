# Dataquor AI Radar | Expert video collections

**Status:** ready-for-agent

## Problem

Readers need a focused way to browse recent technical videos by selected AI
experts. The current Featured collection has too few videos per person and
doesn't provide a reliable source of publication dates or view counts for an
expert-specific ranking.

## User outcome

From an Experts directory, a reader can select any of the eighteen named experts
and browse that expert's up-to-five recent, quality-eligible YouTube videos.
The order follows the existing editorial ranking policy. The reader can use
the current keyword and topic filters, then watch a selected video in the
existing in-app player.

## Approved scope

-   Experts: Matt Pocock, Andrej Karpathy, Dex Horthy, Harrison Chase, Simon
  Willison, Lydia Hallie, Andrew Ng, Chip Huyen, swyx, Armin Ronacher, Kent C.
  Dodds, Barry Zhang, Mario Zechner, Jeremy Howard, Sebastian Raschka, Jim Fan,
  François Chollet and Ilya Sutskever.
- Maintain an offline, locally curated catalog. Do not add live YouTube API
  discovery or require credentials.
- Use only verified, source-linked metadata and original public view counts
  where that use is permitted. Do not invent counts, dates, selection evidence
  or content summaries.
- Reuse the daily editorial eligibility gate. Prefer seven-, fourteen- and
  thirty-day publication windows in order, then widen to older archive records
  as needed. Rank eligible videos using unmodified public view counts where
  permitted, with deterministic publication-date and title tie-breakers. If
  permitted view counts cannot be verified for the expert's eligible results,
  rank the entire collection newest-first by publication date, then title, and
  label the ranking basis; do not mix ranking methods within a collection.
  Apply the four-per-primary-category cap. The two-per-speaker edition cap
  does not apply to a page explicitly focused on one expert.
- Show at most five videos per expert. If fewer than five verifiable,
  eligible videos are available, show the shorter list and its real count;
  never pad the list.
- Search and topic filters narrow the selected expert's list without changing
  the daily edition. Preserve the expert and filters in shareable URLs.
- Use YouTube's official embedded player and source link. Do not download
  videos, fetch transcripts, or make transcript-based briefs.
- Across all collections, include only videos with in-app playback: the
  official YouTube embed or a local video. Exclude link-only, unavailable or
  otherwise unsupported records. Expert catalog entries additionally require
  verification that their public watch page and official embedded player are
  available and playable. Never route playback to a popup or silently
  substitute another video.
- Use the existing responsive visual system and accessible controls. Do not
  reuse the supplied profile-image links; use names and expertise text.

## Acceptance journey

1. Open Experts and see all eighteen named profiles and their areas of
   expertise.
2. Select an expert and see at most five videos in the accepted ranking order,
   with the actual number available.
3. Filter that expert's results by a keyword or topic; clearing filters restores
   the full expert list.
4. Open a result and watch it in the existing in-app player with related
   videos beside it. The selected video is playable in the official embedded
   player, not a popup. Browser back returns to the same expert and filters.
5. On mobile, navigate and play a video without horizontal overflow or a popup.
6. With missing, expired or unverified metadata, the affected video is excluded
   from the ranked list rather than given a fabricated value.
7. Videos that fail verification in the official embedded player are excluded
   rather than linked as playable results.

## Out of scope

- Live YouTube API access, automatic source discovery, accounts or persistent
  follow subscriptions.
- Transcript collection, summaries, profile portraits, popularity scores or
  a guarantee that every expert always has five qualifying videos.
- Changing Today, its selection, or the ranking policy for daily editions.

## Decisions

The user selected a curated local catalog, the existing quality-and-permitted-
views ranking policy, and a fixed maximum of five videos. If permitted view
counts cannot be verified, rank the entire expert collection newest-first,
label the basis and do not invent counts or mix ranking methods. If the recent
publication windows have too few qualifying videos, search older archive
records in descending recency. The profile view intentionally bypasses only
the daily per-speaker diversity cap; all other eligibility, permission and
category constraints remain.
