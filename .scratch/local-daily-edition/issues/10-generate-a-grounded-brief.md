# 10: Generate a grounded brief

**What to build:** Show an English brief from authorized evidence or explain its absence without inventing takeaways.

**Blocked by:** 02 Inspect and play a presentation, 05 Review technical evidence

**Status:** ready-for-agent

- [ ] The expanded card shows an English brief with problem, audience, prerequisites, lessons and source attribution where supported. Distinguish source facts from generated interpretation.
- [ ] Use authorized material only, including suitable permitted translations. Do not infer content from a title. Show an unavailable state for missing, insufficient or forbidden evidence.
- [ ] Use Ollama only. Reuse permitted valid results, refresh changed inputs and invalidate withdrawn evidence. An unavailable model never triggers a hosted fallback.
- [ ] Browser and permission tests cover a grounded brief, an international presentation and unavailable evidence. Verify no unauthorized model request and no stale brief after permission loss.
