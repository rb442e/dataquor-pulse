# Expert video verification

**Review date:** 2026-12-15

## Outcome

No new expert-archive record is included until its source metadata and in-app
embedded playback are verified. The verified expert catalog remains empty
rather than claiming unverified archive entries.

When an expert has no verified archive records, the profile now falls back to
matching talks already present in the curated Featured collection. This is a
cross-listing of existing records, not a live channel search or a claim that
the Featured collection is a complete expert archive. It uses the same in-app
player and request-time publication metadata as the Featured list.

The public watch page for [Full Walkthrough: Workflow for AI Coding](https://www.youtube.com/watch?v=-QFHIoCo-Ko)
identified Matt Pocock, AI Engineer as uploader, and April 24, 2026 as the
publication date. Its duration is listed in the existing Featured catalog, but
was not independently confirmed from the public player. In the local app, the
embedded frame rendered black and playback could not be confirmed, so this
video is not marked playable or added to the expert catalog.

The remaining identity-only candidates documented during the archive review
lack one or more required fields or embedded-playback verification. An
oEmbed-provided iframe is not by itself proof that playback works in the app.

## Follow-up review

On 2026-12-16, the official [Matt Pocock videos page](https://www.youtube.com/@mattpocockuk/videos)
listed recent technical videos including [Watch me ship a 21,000-line feature
with mattpocock/skills](https://www.youtube.com/watch?v=jVBlkOF8sHk) (shown as
three weeks old) and [The Home Repo: The effortless multi-repo agent
setup](https://www.youtube.com/watch?v=hWe-j78vNpc) (shown as one month old).
Those relative ages are not exact publication dates.

Opening the public watch pages for the first candidate and [AI Skills with Matt
Pocock](https://www.youtube.com/watch?v=4DhcSPkEbwI) in the review browser
showed “Your browser can't play this video”; the player reported an unsupported
AV1 codec. This indicates the review browser cannot verify playback, not that
the videos are globally unavailable. No candidate was added: successful
playback in the app's target browser and exact publication metadata remain
unverified.

## Featured metadata permission review

The Featured records in `apps/web/app/featured.ts` contain no publication
dates and set every view count to `null`. The [YouTube Terms of
Service](https://www.youtube.com/t/terms) define metrics as Content, authorize
displaying videos through the embeddable player, and restrict other use of the
Service or Content unless authorized by YouTube or by prior written permission.
The [YouTube Developer Policies guide](https://developers.google.com/youtube/terms/developer-policies-guide)
applies to API services and does not establish permission to copy metrics by
manually reading watch pages. Under the project's permission requirements, no
clear basis was established to copy and display these values outside the
official player. No counts or dates were copied, and no API or automated page
collection was used. Keep the fields blank unless an authorized source or
permission is established.

## Curation rule

An expert record must have verified title, speaker, uploader, ID, publication
date, duration, technical relevance, and successful playback in the official
embedded player. Use the recency fallback when permitted view counts are
unavailable; never use that fallback to waive metadata or playback checks.

## Official API metadata option

Reviewed the official YouTube Data API documentation on 2026-12-16. The
documented `videos.list` method can retrieve public video data by ID using an
API key; OAuth is not required for public ID queries. Its `snippet.publishedAt`
is an ISO 8601 date-time, and `statistics.viewCount` is the count returned by
YouTube. The endpoint accepts up to 50 IDs per request, and the published
quota table assigns `videos.list` one unit per request. Projects enabling the
API have a default 10,000 units per day for most methods, subject to change.

This provides a source for both exact publication time and current view count
for already-known IDs without scraping watch pages. A local implementation
could request metadata server-side at render time, keep the API key out of the
browser, and avoid persisting or deriving view statistics. `publishedAt` can be
formatted as local date/time plus a relative age; display raw `viewCount` only
when the API returns it, and do not rank videos by views or combine counts.
The key must belong to the app's own API project and must not be committed.

The policy position still needs care. The Developer Policies prohibit
aggregating API Data and use of statistical data beyond what is permitted;
the current developer-policy guide says permission for derived metrics or
storing statistical data requires an approved API compliance/audit request
(rules effective June 1, 2026). This review did not establish that showing
separate counts simultaneously across a multi-channel collection is permitted.
Therefore do not store counts or compute comparisons; get a compliance
determination before enabling collection-wide view counts. A narrower
implementation can request a count only for the selected video, while
retrieving publication timestamps for the curated IDs. This reduces the
statistical-data scope but is not a legal clearance; all displayed fields must
still follow the API terms and policy.

API clients must also link YouTube's Terms of Service, maintain a privacy
policy that discloses YouTube API Services use and links Google's Privacy
Policy, and add independent value rather than mimic YouTube. Those obligations
must be considered before any public release. The app remains local-only.

Primary sources:

- [Video resource: `snippet.publishedAt` and `statistics.viewCount`](https://developers.google.com/youtube/v3/docs/videos)
- [`videos.list`: public-ID API-key access and 50-ID limit](https://developers.google.com/youtube/v3/docs/videos/list)
- [Quota costs](https://developers.google.com/youtube/v3/determine_quota_cost)
- [YouTube API Services Developer Policies](https://developers.google.com/youtube/terms/developer-policies)
- [Developer Policies Guide: metrics, data storage and independent value](https://developers.google.com/youtube/terms/developer-policies-guide)
- [YouTube API Services Terms of Service](https://developers.google.com/youtube/terms/api-services-terms-of-service)
