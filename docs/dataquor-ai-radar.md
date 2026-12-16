# Dataquor AI Radar

*Stay Ahead of AI Engineering.*

Dataquor AI Radar helps practicing AI engineers, software architects and senior developers decide which technical talks are worth watching today. It selects up to the configured daily limit across all topics (30 by default). Technical quality comes first. Popularity orders eligible talks where permitted.

The first version runs in **one local environment**, uses **Ollama only** and requires **free, authorized use** of tools and content. These documents describe the intended product. The [local seeded reader](../README.md) is implemented. Live discovery and editorial processing remain planned.

## Start here

- [First local release specification](../.scratch/local-daily-edition/spec.md) and [13 implementation tickets](../.scratch/local-daily-edition/issues/). Start with [the seeded daily edition](../.scratch/local-daily-edition/issues/01-read-a-seeded-daily-edition.md).

- [Decision log](decision-log.md) tracks Q1-Q70, including revisions, deferred decisions and open proposals.
- [Glossary](../GLOSSARY.md) defines the terms used across the project.
- [Architecture decisions](decision-log.md#architecture-decision-records) explain the main trade-offs.
- [Cost, licenses and content rights](compliance-and-licensing.md) defines the checks for every integration.

## Product and editorial guide

| Question | Read |
| --- | --- |
| What does the reader see? | [Interface design](interface-design.md) and [sample edition](application-preview.md) |
| Where do candidates come from? | [Sources](conference-sources.md) and [experts](ai-experts.md) |
| What qualifies? | [Selection rules](video-selection.md) and [categories](knowledge-categories.md) |
| How is an edition assembled? | [Ranking and publication](daily-ranking.md) |
| How does the library grow? | [Technology evolution](technology-evolution.md) |

## Engineering guide

- [Local architecture and stack](architecture.md)
- [Daily processing and AI](processing-architecture.md)
- [Development and quality standards](local-development.md)

## Scope over time

Start with YouTube videos, a shared daily edition, a searchable history, basic topic pages and editorial review. Schedule publication of human-reviewed editions. Automatic approval remains outside this release. The [decision log](decision-log.md) distinguishes product goals from immediate implementation choices.

The longer-term vision includes anonymous public discovery, synchronized personal features for signed-in readers and potential commercial offerings. Advanced analysis, team libraries and Ask Dataquor are possible paid features. This vision does not authorize hosting, payment processing or paid dependencies now.
