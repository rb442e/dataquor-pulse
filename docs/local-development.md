# Local development and engineering standards

Use one local development environment. Docker Compose should start the required supporting services, including PostgreSQL with pgvector. Provide fixtures and simulated integrations so a developer can exercise the product without credentials. Keep Ollama as the sole model runtime. Native versus containerized Ollama remains open.

## Command interface

See the [run guide](../README.md). The reader, seed and verification commands are available. Both pipeline commands are planned. Use `./pnpmw` in place of `pnpm` for the local launcher.

| Command | Expected result |
| --- | --- |
| `pnpm run setup` | Validate dependencies and configuration, initialize the database, run migrations and seed sample data. |
| `pnpm dev` | Start the local application and its supporting services with one command after setup. |
| `pnpm test` | Run the current integrated browser suite. |
| `pnpm test:e2e` | Exercise reader and editorial journeys through Playwright. |
| `pnpm db:seed` | Load representative sample data. |
| `pnpm pipeline:run` | Run candidate processing locally. |
| `pnpm pipeline:publish` | Publish a local edition subject to the editorial controls. |
| `pnpm verify` | Run the project quality checks. |

Backup, restore and status commands remain proposals under Q70.

## Quality gates

- Follow test-driven development and strict TypeScript. Exercise domain behavior in unit, integration and end-to-end tests. Include automated accessibility checks.
- Use database migrations, structured logs and tracing. Version prompts and AI evaluations alongside application changes.
- Use the installed domain-modeling, TDD, codebase-design and code-review skills when applicable. Maintain the [glossary](../GLOSSARY.md) and [architecture records](decision-log.md#architecture-decision-records).
- Use GitHub Actions within free allowances for linting, type checks, unit and integration tests, end-to-end tests, dependency and secret scanning, and container build validation. Stop before incurring charges. No staging or production deploys.

[Architecture](architecture.md) · [Documentation index](dataquor-ai-radar.md)
