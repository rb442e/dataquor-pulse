# Dataquor AI Radar | First local daily edition

**Status:** ready-for-agent

## Problem Statement

An AI engineer starting the day has to search many conference channels, identify reposts and decide whether a popular talk actually teaches a useful technique. Publication dates can obscure old recordings. Without knowing what a summary is based on, the reader cannot tell which claims to trust.

An editor needs to explain why a talk made the cut, correct a selection and protect source rights without running paid services or maintaining a cloud deployment.

## Solution

Build a local editorial workflow that turns a set of trusted YouTube sources into one shared, human-reviewed daily edition of up to a configurable number of technical videos (30 by default). On Today, a reader can scan the selection, inspect a talk, see a brief when evidence permits and watch at the source. Explore makes earlier selections searchable.

The first demonstration runs from seed data with no credentials. It must exercise collection, review, publication and reading through the same application used for permitted live discovery. A working demonstration never depends on external services. Live YouTube access has a separate permission and cost gate.

## User Stories

### Reader

1. As an engineer, I want to see the date of today's edition and its actual number of selections so that I know what is current.
2. As a reader, I want a compact feed with titles, descriptions, speakers,
   events, durations, permitted thumbnails and views, and relative publication
   age below each video so that I can compare talks and see how recent they are.
3. As a reader, I want a usable layout on mobile and desktop with a system theme and manual override so that I can scan it comfortably.
4. As a reader, I want to distinguish presentation and publication dates so that an older recording is recognizable.
5. As a reader, I want to see when an edition is pending or contains no selections so that old talks are never passed off as today's picks.
6. As an engineer, I want to expand an intelligence card to see topics, difficulty, prerequisites, audience and takeaways so that I can decide whether to watch.
7. As a reader, I want a clear indication when a technical brief is unavailable so that I can distinguish verified facts from interpretation.
8. As a reader, I want the official embedded player and original link when permitted so that I can watch without downloading a copy.
9. As a returning reader, I want to search past editions by keywords and filter by topic, speaker, conference, date, duration and difficulty so that I can rediscover a useful presentation.
10. As a reader, I want to open a topic page with dated selections so that I can follow a technical subject over time.
11. As an engineer, I want to search by meaning even when my wording differs from a title so that I can find relevant talks.

### Editor

12. As an editor, I want to inspect a source's channel, organization, expertise and credibility before approval so that unvetted suggestions cannot feed an edition.
13. As an editor, I want to pause monitoring and inspect operation-specific permissions so that I can prevent unauthorized collection or reuse.
14. As an editor, I want to run discovery and see the candidates and any failures so that I can investigate incomplete runs.
15. As an editor, I want to retry an interrupted run without duplicating candidates so that I can recover safely.
16. As an editor, I want evidence for technical depth, practical applicability, novelty, speaker credibility, content quality and relevance so that I can make an informed decision.
17. As an editor, I want to approve or reject a candidate with a recorded reason so that a popular but shallow talk cannot bypass review.
18. As an editor, I want to recognize the same presentation across uploads or events and choose the original complete version so that readers avoid repeats.
19. As an editor, I want to review English briefs based on permitted evidence, including translations where available, so that international speakers can be represented accurately.
20. As an editor, I want to preview why a candidate was selected or skipped so that I can inspect the time window, quality decision and diversity limits.
21. As an editor, I want a short edition when supply is low so that weak candidates never fill a quota.
22. As an editor, I want to release a reviewed selection at 6 AM Eastern every day so that readers have a consistent morning edition.
23. As an editor, I want later discovery and view-count changes to leave the published selection stable so that readers see a consistent edition.
24. As an editor, I want to replace or withdraw a talk and retain a permitted audit record so that errors can be corrected.
25. As an editor, I want revoked material removed from reader views, search and derived stores so that expired rights are respected.

### Local operator

26. As a developer, I want automated setup and a single startup command after setup so that I can demonstrate an edition without keys or paid services.
27. As an operator, I want visible run status, retry controls and usage information so that I can identify failures and prevent unwanted charges.
28. As an operator, I want optional live discovery to stop when quota or permission is unavailable so that local work can continue safely.
29. As an operator, I want unsupported inference to fail visibly without a remote fallback so that the application remains local and free to use.

## Implementation Decisions

- Use the agreed TypeScript modular monolith with a Next.js reader, administrative UI, Fastify REST API and asynchronous worker. Share domain rules across entry points. Use PostgreSQL, Drizzle, full-text search and pgvector. Validate contracts with Zod and document them in OpenAPI.
- Keep one local environment with Compose-managed supporting services. Seed synthetic sources, evidence, candidates and dated editions. Simulated integrations exercise the same business rules as live inputs. Use Ollama exclusively for real inference and embeddings.
- Distinguish the trusted source, uploaded video, presentation, review decision and edition membership. Keep separate dates, speakers, one primary category, additional topics and provenance. A source approval does not confer rights to every operation.
- Restrict collection to approved, active sources. Apply deterministic exclusions first. Require evidence for the human review decision. Keep selection eligibility separate from permission to summarize. An unsupported brief must never be presented as an inference from a title.
- Use only permitted inputs for classification, comparison, summaries and retrieval. Version prompts and evaluations. Cache only while allowed and invalidate stale inputs. Preserve citations or timestamps when available. Avoid sending material to hosted models.
- Preserve a reviewable choice of the original complete presentation across duplicates. Review prior appearances. Use unmodified public views only where permitted, after the technical review. Do not derive a new engagement score.
- Start with seven days of publication dates. Widen to 14 then 30 days as needed. Enforce the configured edition limit, four selections per primary category and two per speaker. A shorter edition is valid. Keep the reasons for omissions inspectable.
- Publish a reviewed edition once per Eastern calendar day at 6 AM, including weekends, while the local process is running. Keep the selection stable until explicit correction or withdrawal. No automatic approval of unreviewed material. Recovery after downtime remains undecided.
- Respect removal and refresh obligations across all projections, including cached briefs, search text and vectors. Keep only permitted audit information. Require a verified no-fee basis for live requests and a safe stop before paid usage.
- For already-curated YouTube IDs, request `snippet.publishedAt` at render time and show its local date/time plus relative age. Sort the Featured list newest-first by exact publication timestamp, falling back to date-only publication dates; keep undated videos last, preserve source order for ties, and retain older videos at the bottom. Request `statistics.viewCount` only for the video currently open in the player. Keep live search/discovery out of scope, do not persist API responses or compare counts, and preserve credential-free offline operation with a clear setup notice.
- Deliver the quality checks within each increment. Use strict typing, migrations, automated accessibility checks, logging and failure diagnostics. Keep CI within free allowances and avoid deployment steps.

## Testing Decisions

There is no application test suite yet. Use the highest available boundary for each observable behavior. Prefer public actions and rendered results over assertions about internal classes, exact SQL, prompts or component structure.

**Primary acceptance journey.** Playwright drives the editor and reader through the local application backed by real PostgreSQL. Control source responses, Ollama responses and time. Start with an unapproved source, approve it, collect a candidate, inspect the evidence, approve the candidate, review the preview and advance time to 6 AM Eastern. Open Today in a separate reader session, inspect the selected presentation, then find it in the library. Repeat the run to prove there is still one edition.

| Case | Observable result |
| --- | --- |
| Unapproved channel or revoked permission | No prohibited fetch, inference, display or embedding occurs. |
| Six acceptable talks after 30 days | Six appear. Rejected talks stay out despite higher views. |
| Overfilled fixture | A selection above the configured limit, fifth primary-category talk or third appearance by one speaker cannot violate a cap. |
| Scarce and duplicated material | A wider window admits eligible older uploads and retains a single complete version of a repeated presentation. |
| Missing summary rights | An independently eligible listing remains factual, shows an unavailable brief and triggers no forbidden model request. |
| Retry after interrupted collection or publication | No duplicate candidate, edition or visible membership. |
| Weekend and daylight saving transitions | The running scheduler publishes at 6 AM Eastern before and after the clock change. |
| Later view-count change | Order stays stable until editorial action. |
| Withdrawn material | Reader details and all retrieval results cease exposing it after the action. |
| Quota exhausted or local model unavailable | The affected operation stops visibly, with no paid or remote fallback. |
| No credentials and network disabled | The seeded editorial journey passes. Simulated playback verifies the intended source without fetching external content. |

Use focused tests for ranking, permissions and retries, plus integration checks for persistence and search. Exercise desktop and mobile views, keyboard access and theme changes. Run a separate local Ollama smoke test with an authorized model and synthetic evidence before declaring real inference functional. Live access requires independent verification and is never a prerequisite for offline tests.

## Out of Scope

- Cloud deployments, production billing, managed identity, provider abstraction or any paid fallback.
- Fully autonomous publishing before validation, backfilling missed editions, automatic model selection, manual document import and backup commands.
- Personal accounts, saved progress, personalized feeds, native apps, full expert and event directories, email delivery, weekly intelligence reports and Ask Dataquor in this first increment.
- Unauthorized collection or reuse of transcripts, video downloads and indefinite retention of restricted data.

## Further Notes

The first-release boundary and the 13 implementation tickets are approved. The full product vision remains in the decision log. The prior five-minute minimum, exact review thresholds, tie-breaking rules and behavior after missed runs require explicit decisions before being treated as permanent policy. Use human review for ambiguous cases. The local account model and specific runtime packaging also remain open.

The implementation target is an approved local workflow. Do not describe the live integration as available until its rights, credentials, quotas and actual behavior have been verified.
