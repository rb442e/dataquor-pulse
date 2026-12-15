# Local architecture

Run one local environment with no cloud deployment. The application should work with sample data and simulated integrations without a Google project, API key or paid inference. Live YouTube discovery and playback are external interactions and can require connectivity. They do not change the deployment target.

## Application boundaries

The [modular monolith](adr/0002-modular-monolith.md) shares domain logic across four entry points in one pnpm and Turborepo workspace. The following is the planned layout.

| Path | Responsibility |
| --- | --- |
| `apps/web` | Reader experience in Next.js and React with Tailwind CSS and shadcn/ui |
| `apps/api` | Node.js and Fastify REST endpoints with OpenAPI contracts and Zod validation |
| `apps/worker` | Asynchronous discovery, review preparation, indexing and publication |
| `apps/admin` | Source registry, expert management, editorial actions, pipeline failures, AI usage, configuration and audit history |
| `packages/domain` | Shared eligibility, duplicate detection, selection and edition rules |
| `packages/database` | Drizzle schema, migrations and PostgreSQL access |
| `packages/ai` | Ollama inference, embeddings, versioned prompts and evaluations |
| `packages/integrations` | Authorized source access and simulated responses |
| `packages/ui`, `packages/config` | Reusable components and validated configuration |
| `infrastructure`, `tests` | Local service definitions and cross-application tests |

Use TypeScript throughout. Introduce Python only for specialized machine learning needs. Keep the domain rules shared and avoid cloud portability layers.

## Data and inference

PostgreSQL holds candidates, source records, editorial decisions, edition history and personal preferences. Combine PostgreSQL full-text search with pgvector for permitted content. Preserve attribution and source references through retrieval. Check retention obligations for stored content and any derived representations.

[Ollama is the sole runtime](adr/0001-local-only.md) for generation and embeddings. There is no external AI fallback. Evaluate model licenses for the intended use independently of the runtime.

## Unsettled implementation choices

The local job scheduler, file storage, logger, authentication and model configuration are proposals in [Q63-Q68](decision-log.md#round-6---implementation-choices). The earlier cloud identity providers and staging and production plans are outside this deployment. The administration UI remains required even if the local deployment ends up serving one person.

[Daily processing](processing-architecture.md) · [Local development](local-development.md) · [Documentation index](dataquor-ai-radar.md)
