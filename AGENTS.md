# Dataquor AI Radar

Read the [decision log](docs/decision-log.md) and [glossary](GLOSSARY.md) before changing product behavior. Distinguish approved requirements from proposals and longer-term goals.

- Keep one local environment. No cloud deployment or cloud portability layer.
- Use Ollama exclusively for inference and embeddings. Check model licenses separately.
- Follow the [cost and permission requirements](docs/compliance-and-licensing.md). Use free, authorized tools and content. Skip uncertain uses and stop at free quotas.
- Preserve credential-free local development with fixtures and simulated integrations.
- Follow the [engineering standards](docs/local-development.md). The documented commands are planned until implemented.
- Keep the decision log and relevant topic documents aligned when decisions change.

## Agent skills

### Issue tracker

Use local Markdown. See [Issue tracker](docs/agents/issue-tracker.md).

### Triage labels

Use the five default labels. See [Triage labels](docs/agents/triage-labels.md).

### Domain docs

Use one glossary and one set of ADRs. See [Domain docs](docs/agents/domain.md).
