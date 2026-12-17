# Dataquor AI Radar | Expert video collections

**Status:** ready-for-agent

## Problem

Readers need a focused way to browse recent technical videos by selected AI
experts. The current Featured collection has too few videos per person and
doesn't provide the verified publication dates needed for an expert-specific
newest-first collection.

## User outcome

From an Experts directory, a reader can select any of the eighteen named experts
and browse that expert's up-to-ten newest, quality-eligible YouTube videos.
The order follows verified publication dates. The reader can use the current
keyword and topic filters, then watch a selected video in the existing in-app
player.

## Approved scope

-   Experts: Matt Pocock, Andrej Karpathy, Dex Horthy, Harrison Chase, Simon
  Willison, Lydia Hallie, Andrew Ng, Chip Huyen, swyx, Armin Ronacher, Kent C.
  Dodds, Barry Zhang, Mario Zechner, Jeremy Howard, Sebastian Raschka, Jim Fan,
  François Chollet and Ilya Sutskever.
- Maintain an offline, locally curated catalog. Do not add live YouTube API
  search or automatic discovery. For already-curated IDs, the reader may make
  an optional server-side metadata lookup using a local key; the directory and
  tests must still work without credentials.
- Use only verified, source-linked metadata. Display original public view
  counts only for the video currently open in the player and only where that
  use is permitted; do not use views to order expert results. Do not invent
  counts, dates, selection evidence or content summaries.
- Show the exact publication date/time and relative age below each video when
  available. Request view statistics only for the selected video and label
  when the count was checked. Omit missing values.
- Fetch publication metadata from the official YouTube Data API for known IDs
  at render time. Do not persist API responses, search for candidate videos,
  calculate comparisons or aggregate view counts. Preserve explicit metadata
  errors and show the videos even if a lookup fails.
- Reuse the daily editorial quality, rights and playback eligibility gates.
  Order expert videos by verified publication date descending, then title and
  video ID for deterministic ties. Apply the four-per-primary-category cap.
  The two-per-speaker edition cap does not apply to a page explicitly focused
  on one expert.
- Show at most ten videos per expert. If fewer than ten verifiable,
  eligible videos are available, show the shorter list and its real count;
  never pad the list. The category cap may also result in a shorter list.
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
2. Select an expert and see up to ten verified videos, newest-first by
   publication date, with the actual number available.
3. Filter that expert's results by a keyword or topic; clearing filters restores
   the full expert list.
4. Open a result and watch it in the existing in-app player with related
   videos beside it. The selected video is playable in the official embedded
   player, not a popup. Browser back returns to the same expert and filters.
5. On mobile, navigate and play a video without horizontal overflow or a popup.
6. With missing publication metadata, show the verified stored date if present
   and omit otherwise. Do not fabricate values or hide a playable video solely
   because optional API metadata is missing.
7. Videos that fail verification in the official embedded player are excluded
   rather than linked as playable results.
8. Without a local API key, show a clear setup notice and make no YouTube Data
   API request; the offline browser suite remains credential-free.

## Out of scope

- Live YouTube API search/discovery, accounts or persistent follow
  subscriptions.
- Transcript collection, summaries, profile portraits, popularity scores or
  a guarantee that every expert always has ten qualifying videos.
- Changing Today, its selection, or the ranking policy for daily editions.

## Decisions

The user selected a curated local catalog and a maximum of ten videos per
expert, ordered newest-first by verified publication date. Preserve the
four-per-category cap and all quality, permission, metadata and playback
checks; show fewer when fewer than ten records pass. The profile view bypasses
the daily per-speaker diversity cap. This ordering decision supersedes the
earlier expert-page views ranking, without changing the daily edition.
