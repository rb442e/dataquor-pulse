# Ranking and publishing a daily edition

The shared edition contains at most the configured number of videos across all categories. The default is **30**, set with `RADAR_DAILY_EDITION_LIMIT` in the environment used to start both the reader and API. The value must be a positive integer. A shorter edition meets the goal when fewer candidates qualify.

## Editorial sequence

1. Start with videos published in the last seven days. Use the upload's publication date and show the actual presentation date separately when known.
2. Apply the [selection rules](video-selection.md). Check for prior appearances, duplicate uploads and substantially repeated talks. Prefer the original complete presentation.
3. Rank eligible videos by unmodified public view counts where that use is permitted. Keep the technical review separate from popularity. Never construct a proprietary engagement score from restricted data.
4. Select at most four videos per primary category and two per speaker. Additional topic labels do not create extra slots.
5. If space remains, widen the window to 14 days and then 30 days, applying the same rules. Stop at the configured daily limit or when eligible candidates run out.

**Example.** If six videos pass review after the full search, publish six. If four agent talks have already been selected, a fifth with the same primary category cannot displace an eligible talk from another category just because it has more views.

## Publication and corrections

Publish at **6 AM US Eastern time** every day, including weekends. Continue collecting tomorrow's candidates without reranking today's edition when counts change. Administrators can correct, replace or remove selections. Honor source removals and keep an audit history of editorial actions subject to retention rules.

Begin with human review before publication. Automate only after validation. The behavior after a missed publication on a sleeping Mac remains open under Q69.

## Controls in the original design

The original configuration proposed a five-minute minimum, default exclusion of previously featured videos, alternative windows of 24 hours, 14 days and 30 days, a latest-first view and a **Copy configuration** action. These details came from the initial brief. The interview established the shared edition rules above. Personal sorting and filters leave the published edition intact.

[Decision log, Q4-Q7 and Q16-Q22](decision-log.md) · [Documentation index](dataquor-ai-radar.md)
