# Dataquor AI Radar decision log

Recorded on December 15, 2026 from the six planning rounds. Question numbers preserve the interview order. These are design decisions, not an implementation report.

**Current scope.** Run one local environment. Use Ollama exclusively. Choose free tools and content only where the intended use is lawful and complies with licenses and platform terms. No paid fallback. Keep the broader product vision separate from what runs locally.

**How to read this log.** Accepted means agreed direction. Later means an agreed future goal with no delivery date. Revised means a later answer changes the original proposal. Conditional means the standing cost and permissions rule applies and the specific choice still needs verification. Open proposals have no individual approval. Deferred means the decision was explicitly postponed.

## Round 1 - Product and audience

| ID  | Status   | Decision                                                                                                                                                                               |
| --- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1  | Accepted | Serve practicing AI engineers, software architects and senior developers building production AI. Consider researchers and executives later.                                            |
| Q2  | Accepted | Help readers answer “What happened in AI engineering that deserves my attention today?” Save research time and surface useful techniques.                                              |
| Q3  | Accepted | Launch with videos only. Leave room for other formats later. Supporting evidence can come from other permitted materials.                                                              |
| Q4  | Revised  | Configure the maximum number published across all topics; default to 30. Six qualifying videos make a complete edition. The default was raised from 15 on December 15, 2026.           |
| Q5  | Accepted | Require technical quality before ranking by popularity. Use permitted original counts and avoid invented engagement metrics.                                                           |
| Q6  | Accepted | Include vetted independent educators alongside official technical channels.                                                                                                            |
| Q7  | Accepted | Everyone sees the same edition. Filters and subsequent personalization leave that selection intact.                                                                                    |
| Q8  | Accepted | Generate a technical brief only with sufficient authorized evidence. Explain the problem, lessons, prerequisites and intended audience.                                                |
| Q9  | Accepted | Keep a searchable history subject to source availability, retention obligations and continuing rights.                                                                                 |
| Q10 | Later    | Allow public browsing, searching and watching without login. Require accounts for synchronized bookmarks, preferences and personalization. Local access policy is open.                |
| Q11 | Later    | Preserve a commercial SaaS option with free daily discovery. Consider paid advanced intelligence, personalization, team libraries and evolution tracking. No current billing decision. |

## Round 2 - Editorial decisions

| ID  | Status   | Decision                                                                                                                                                                  |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q12 | Accepted | YouTube is the sole MVP video source. Leave room for other sources later.                                                                                                 |
| Q13 | Accepted | Start with roughly 30-50 vetted sources. Track organization, channel, specialties, credibility and monitoring status.                                                     |
| Q14 | Accepted | AI may suggest sources. An administrator must approve each before it joins the trusted registry.                                                                          |
| Q15 | Accepted | Include international talks with adequate permitted transcripts or translations. Write briefs in English initially.                                                       |
| Q16 | Accepted | Assess technical depth, practical value, novelty, speaker credibility, content quality and topic relevance with evidence. Exclude candidates below the quality threshold. |
| Q17 | Accepted | Limit each edition to four videos per primary category and two per speaker.                                                                                               |
| Q18 | Accepted | Detect duplicate uploads and substantially repeated talks across events. Prefer the original complete presentation.                                                       |
| Q19 | Accepted | Show publication and presentation dates separately when known. Flag older material.                                                                                       |
| Q20 | Accepted | Start with seven days, widen to 14 then 30 when needed, and accept a short edition.                                                                                       |
| Q21 | Accepted | Publish at 6 AM US Eastern every day including weekends. Keep the selection stable while gathering tomorrow's candidates.                                                 |
| Q22 | Accepted | Begin with human review. Automate after validation and retain manual approval, rejection, replacement and removal.                                                        |
| Q23 | Accepted | Expand a compact listing into an intelligence card with speaker, level, duration, topics and supported technical takeaways.                                               |

## Round 3 - Experience and knowledge discovery

| ID  | Status   | Decision                                                                                                                                             |
| --- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q24 | Accepted | Keep a compact vertical feed with thumbnails on the right.                                                                                           |
| Q25 | Accepted | Start with responsive mobile-first web and PWA support. Revisit native apps later.                                                                   |
| Q26 | Accepted | Follow the system theme and allow a light or dark override.                                                                                          |
| Q27 | Accepted | Today, Explore, Experts, Events and Saved. Use bottom navigation on mobile and a sidebar on desktop.                                                 |
| Q28 | Accepted | Use the official embedded player with an original-video link and an adjacent brief when available.                                                   |
| Q29 | Accepted | Combine keyword and semantic search. Filter by speaker, topic, conference, date, duration and difficulty.                                            |
| Q30 | Accepted | Follow topics, experts and conferences in My Topics, separate from Today.                                                                            |
| Q31 | Accepted | Make progress and notes private and optional. Include watch later, partially watched, watched and completed.                                         |
| Q32 | Accepted | Offer an opt-in morning email with selections, short summaries and links. Delivery must fit the local and cost constraints.                          |
| Q33 | Accepted | Start with basic topic pages. Grow them into timelines with foundations, developments, techniques, experts and related topics.                       |
| Q34 | Accepted | Identify trends using evidence of changing coverage across trusted sources.                                                                          |
| Q35 | Later    | After daily processing is reliable, produce weekly reports on emerging and growing topics, breakthroughs, expert perspectives and recommended talks. |
| Q36 | Later    | Consider premium Ask Dataquor for cross-talk answers with citations and timestamps where available.                                                  |

## Round 4 - Engineering

| ID  | Status   | Decision                                                                                                                                                                                                 |
| --- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q37 | Accepted | Use TypeScript across applications and jobs. Reserve Python for specialized ML needs.                                                                                                                    |
| Q38 | Accepted | Next.js, React, Tailwind CSS, shadcn/ui, Node.js, Fastify, REST, OpenAPI, Drizzle, PostgreSQL, pgvector, Zod, pnpm and Turborepo.                                                                        |
| Q39 | Accepted | Modular monolith with web, API, worker and admin entry points and shared domain logic.                                                                                                                   |
| Q40 | Revised  | Rejected AWS. GCP was initially preferred with independent local development. Q51 and Q59 subsequently remove cloud deployment.                                                                          |
| Q41 | Accepted | Provide Docker Compose for local services and fixtures for credential-free operation within the single environment.                                                                                      |
| Q42 | Accepted | Process asynchronously in independently monitored, retryable stages with safe reprocessing and recovery.                                                                                                 |
| Q43 | Revised  | Q57 replaces multiple providers and the provider abstraction with Ollama only.                                                                                                                           |
| Q44 | Accepted | Filter before inference, examine permitted metadata first, use smaller models for simple tasks, cache permitted results, invalidate changed inputs and track usage per candidate, selection and edition. |
| Q45 | Accepted | Require an authorized transcript or sufficiently detailed permitted material for AI summaries. Label missing briefs and use only verified facts.                                                         |
| Q46 | Accepted | Use retrieval-augmented generation over permitted material with provenance, attribution and timestamps where available.                                                                                  |
| Q47 | Accepted | PostgreSQL is the system of record for relational data, search, embeddings, editorial decisions and preferences.                                                                                         |
| Q48 | Revised  | Google, GitHub and email via managed authentication were accepted for a hosted product. No hosted identity dependency in the local environment. Local accounts remain open.                              |
| Q49 | Accepted | Provide administration from the start for sources, experts, reviews, pipeline failures, AI usage, configuration and audit history.                                                                       |
| Q50 | Accepted | Apply TDD, strict typing, automated quality checks, observability, migrations, security scanning, ADRs and versioned prompts and evaluations. Use installed engineering skills.                          |

## Round 5 - Operating constraints

| ID  | Status      | Decision                                                                                                                                        |
| --- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Q51 | Accepted    | Run locally. Reject cloud architecture and cloud provisioning.                                                                                  |
| Q52 | Accepted    | Skip cloud portability abstractions.                                                                                                            |
| Q53 | Accepted    | One local development environment. No separate demo, local and integration modes.                                                               |
| Q54 | Accepted    | Provide automated setup and one-command startup, plus test, seed, pipeline and verification commands.                                           |
| Q55 | Conditional | Use only no-fee, lawful, policy-compliant discovery. The official YouTube Data API is the candidate. See Q62.                                   |
| Q56 | Accepted    | Require permitted sources, attribution, retention controls and removal handling. No unauthorized scraping, downloads or transcript acquisition. |
| Q57 | Accepted    | Ollama only, including embeddings. No Gemini, Vertex AI, OpenAI or Anthropic inference.                                                         |
| Q58 | Deferred    | The proposed $100 monthly budget was never approved. The later free-only instruction rules out paid services now.                               |
| Q59 | Accepted    | Local is the only deployment environment. No staging or production deployment.                                                                  |
| Q60 | Revised     | Use GitHub Actions for CI within free allowances. Deployment stages are out of scope while local is the only environment.                       |
| Q61 | Accepted    | Keep the folder name dataquor_pulse and use Dataquor AI Radar publicly.                                                                         |

## Round 6 - Implementation choices

The reply to this round delegated tool selection subject to cost, legality and compliance. It did not approve every proposed behavior. Conditional choices below are candidates, not a record of completed license checks, account setup or installation.

| ID  | Status      | Decision or proposal                                                                                                                                                            |
| --- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q62 | Conditional | Prefer official API discovery within free quota. Live access needs a project and key. Keep local development independent of either. No credentials or project provisioned here. |
| Q63 | Conditional | Retain the approved stack. Evaluate pg-boss for jobs and scheduling, local files, Pino and Colima with Docker CLI. Local authentication depends on Q68.                         |
| Q64 | Open        | Run Ollama natively on macOS or containerize it. The runtime itself is settled.                                                                                                 |
| Q65 | Open        | Choose whether to select models automatically from local hardware and installed models. Check each model's license regardless.                                                  |
| Q66 | Accepted    | Q45 already resolves the fallback. Display permitted facts and mark the brief unavailable. Eligibility still requires evidence under Q16.                                       |
| Q67 | Open        | Decide whether to add manual import of authorized slides, transcripts, papers, articles, technical docs, Markdown or PDFs.                                                      |
| Q68 | Open        | Decide whether to start with a single local user, localhost-only access and no registration. Editorial administration remains a requirement.                                    |
| Q69 | Open        | Decide whether startup should catch up only the latest missed edition. Avoid duplicate publication under Q42.                                                                   |
| Q70 | Open        | Decide whether to provide local backup, restore and status commands for the library and personal data.                                                                          |

## First local release

The approved [specification](../.scratch/local-daily-edition/spec.md) and [13 local tickets](../.scratch/local-daily-edition/issues/) define the first release. Test the editorial journey through Playwright with real local PostgreSQL, controlled sources, time and Ollama responses, plus focused ranking, permission and retry tests. Live discovery remains conditional on verified permission and free quota. This release does not settle the remaining open Round 6 choices.

## Architecture decision records

- [One local environment and Ollama](adr/0001-local-only.md)
- [Modular monolith and PostgreSQL](adr/0002-modular-monolith.md)
- [Permission and cost requirements](adr/0003-rights-and-cost.md)

## Round 7 - Expert video collections

| ID  | Status   | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| --- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q71 | Accepted | Add an offline, locally curated directory for Matt Pocock, Andrej Karpathy, Dex Horthy, Harrison Chase, Simon Willison, Lydia Hallie, Andrew Ng, Chip Huyen, swyx, Armin Ronacher, Kent C. Dodds, Barry Zhang, Mario Zechner, Jeremy Howard, Sebastian Raschka, Jim Fan, François Chollet and Ilya Sutskever. Show up to five recent, quality-eligible videos per expert, using permitted original view counts. Start with 7/14/30-day windows and continue into older archive windows if needed. Preserve the category cap; bypass the per-speaker cap only in a page focused on that speaker. Use existing keyword/topic filters and the official player. Do not add live API discovery, transcript access or profile images. If supply or permission is insufficient, show fewer results rather than fabricate data. |

[Documentation index](dataquor-ai-radar.md) · [Glossary](../GLOSSARY.md)
