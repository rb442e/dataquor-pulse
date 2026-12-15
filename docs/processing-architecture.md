# Daily processing and AI

Collect candidates throughout the day. Keep work asynchronous so a failed discovery run cannot silently replace a published edition. Each stage needs independent monitoring, retries, recovery and safe reprocessing.

| Stage | Work and output |
| --- | --- |
| Discover | Poll trusted channels and playlists where permitted. Queue new source suggestions for administrator approval. |
| Collect | Record permitted identifying details, dates, duration, attribution and provenance. Track availability and refresh obligations. |
| Filter | Apply deterministic [eligibility rules](video-selection.md) before spending inference time. Inspect permitted metadata before requesting additional material. |
| Gather evidence | Locate authorized transcripts, translations or sufficiently detailed permitted material. Check the [rights and cost requirements](compliance-and-licensing.md) for each intended use. |
| Evaluate | Use Ollama on allowed inputs. Record evidence for each editorial criterion. Leave unsupported conclusions out. |
| Classify and deduplicate | Assign a primary category and related topics. Detect the same talk across uploads and substantially repeated talks across events. |
| Prepare the card | Write the English technical brief when evidence allows. Show verified details and label an unavailable brief otherwise. |
| Index | Store permitted search text, embeddings, citations and timestamps for keyword search, semantic retrieval and grounded answers. |
| Select and review | Apply [ranking, diversity and window rules](daily-ranking.md). During validation, a human editor reviews the proposed selection before publication. |
| Publish | Publish the shared edition at 6 AM Eastern. Preserve editorial decisions, including later corrections and removals. |

## Examples that distinguish the rules

- **A repost gets more views than the full talk.** Treat both uploads as one presentation and prefer the original complete version.
- **A public talk has no authorized transcript.** A sufficiently detailed, permitted source can support a brief. If only basic facts are available, omit the brief. Do not infer detailed takeaways from a title.
- **A worker retries a completed job.** Reuse valid results and avoid creating a second edition or duplicate entry. How to catch up after a missed scheduled run is a separate open decision.

## Model use and operations

Start with smaller local models for classification and reserve more capable ones for complex analysis. Cache only permitted results. Regenerate when relevant inputs change and honor removal requirements. Monitor resource use and costs per candidate, selected video and edition. Version prompts and evaluation cases.

Administrators can inspect failures, approve, reject, replace and remove videos. The transition from human review to automatic publication requires validation. Success criteria have yet to be set.

[Architecture](architecture.md) · [Decision log](decision-log.md) · [Documentation index](dataquor-ai-radar.md)
