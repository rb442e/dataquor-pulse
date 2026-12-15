# 12: Find talks by meaning

**What to build:** Search permitted text via Ollama embeddings and retain keyword search when unavailable.

**Blocked by:** 11 Search past editions

**Status:** ready-for-agent

- [ ] A natural-language query can retrieve an allowed selection without an exact title match. Display attributable results with dates and keep reader filters effective.
- [ ] Generate embeddings only for permitted text using an authorized local Ollama model. Combine semantic and keyword retrieval in PostgreSQL with pgvector.
- [ ] When the model is unavailable, keyword search remains usable. A withdrawal removes restricted vectors and excludes the item from all results.
- [ ] A deterministic integration fixture and browser test verify a semantic-only match, the keyword fallback and withdrawal. Verify real inference separately with a permitted model and synthetic inputs.
