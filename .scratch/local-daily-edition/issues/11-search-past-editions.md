# 11: Search past editions

**What to build:** Find prior selections by keyword, filter by topic and open a basic topic page.

**Blocked by:** 01 Read a seeded daily edition

**Status:** ready-for-agent

- [ ] Explore finds seeded past selections by keyword with speaker, topic, conference, publication date, duration and difficulty filters. Clearing filters restores the list.
- [ ] A topic page lists dated selections and a reader can open a result. Empty results offer a way to clear the query. Reader actions leave Today unchanged.
- [ ] Include only available published items with permitted search data. Never surface an unpublished candidate or withdrawn material.
- [ ] Exercise keyword matches, combined filters, an empty search and removal using real PostgreSQL and a reader session. Verify newly published items when publication is available.
