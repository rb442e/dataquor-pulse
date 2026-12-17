# Cost, licenses and content rights

The project requires **zero paid software, model and API dependencies**. A future operating budget is deferred. Existing equipment, electricity and internet are outside this software cost target.

These are project requirements. They do not certify an integration, grant rights or establish that a specific license covers a future commercial release.

## Before enabling an integration

1. Identify the intended operation, the source and the applicable license, permission or platform terms. Check commercial use separately when relevant.
2. Verify that the operation incurs no fees. Disable paid fallbacks and automatic upgrades. Stop requests when a free allowance is exhausted.
3. Check attribution, access, refresh, retention and deletion requirements. Keep enough provenance to correct or remove material.
4. Check each additional use separately, including summarization, translation, embedding, retrieval and display. If the intended use is uncertain, skip it.

## Application to Dataquor

| Area | Project rule |
| --- | --- |
| Discovery | Prefer the official YouTube Data API and trusted uploads or playlists within verified free quotas. A live key is optional for local development. |
| Playback | Use the official player and source link. No unauthorized downloads, scraping or transcript extraction. |
| Metadata display | For known video IDs, request `snippet.publishedAt`; request `statistics.viewCount` only for the selected video. Do not scrape, persist counts, rank by views or compute cross-video metrics. |
| API credentials | Keep the local API key server-side in ignored `apps/web/.env.local`. Never expose it to browser code, fixtures, CI or source control. |
| Quota | Use only the default quota. Stop when exhausted; do not request paid quota or add a paid fallback. |
| Analysis | Use only authorized evidence with locally licensed models through Ollama. Public visibility alone is insufficient evidence of reuse rights. |
| Library | Refresh or delete data as required. Respect private or removed videos. Check retained copies, indexes and cached results too. |
| Tooling | Check the license of each dependency, model and container runtime. Keep GitHub Actions within free allowances. |

The local metadata lookup is deliberately request-time and non-persistent. It
does not search for videos, combine or rank view counts, or keep a history of
statistics. YouTube's current policies restrict aggregating API data and
storing statistical data; obtain a compliance determination before changing
this design or publicly distributing an API Client. Public distribution also
requires the API client's terms/privacy-policy notices described in YouTube's
Developer Policies.

## References for implementation review

Check [API setup](https://developers.google.com/youtube/v3/getting-started) and the [quota calculator](https://developers.google.com/youtube/data/determine_quota_cost) before enabling discovery. Review [YouTube developer policies](https://developers.google.com/youtube/terms/developer-policies) and the [policy guide](https://developers.google.com/youtube/terms/developer-policies-guide) for display, storage and derived uses. Check [caption download permissions](https://developers.google.com/youtube/v3/docs/captions/download) separately before attempting transcript access.

[Decision record](adr/0003-rights-and-cost.md) · [Documentation index](dataquor-ai-radar.md)
