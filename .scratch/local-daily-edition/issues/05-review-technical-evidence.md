# 05: Review technical evidence

**What to build:** Evaluate a candidate against the six criteria with Ollama, show evidence and allow an editor to approve or reject it.

**Blocked by:** 04 Collect candidates safely

**Status:** ready-for-agent

- [ ] For a permitted candidate, an editor sees evidence and uncertainties for depth, practical value, novelty, speaker credibility, content quality and relevance, plus primary category and topic labels.
- [ ] Use only permitted inputs with local Ollama. Expose unavailable inference and missing evidence without calling a remote AI service. Record usage and prompt version for permitted evaluations.
- [ ] An editor can approve or reject with a reason. A popular but unsupported talk stays out, and a well-evidenced candidate can qualify without permission to generate a public brief.
- [ ] A browser test covers both outcomes and reload. A controlled response tests unsupported claims, while a separate smoke check uses synthetic evidence and an authorized local model.
