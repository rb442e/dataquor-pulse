# 13: Discover live YouTube candidates

**What to build:** Use approved sources and the official API only with verified no-fee permissions, bounded quota and a safe stop.

**Blocked by:** 04 Collect candidates safely

**Status:** ready-for-agent

- [ ] With no key, missing permissions or unavailable quota, the operator sees why live discovery is unavailable and seeded workflows remain usable. Never scrape or switch to a paid service.
- [ ] For verified no-fee, permitted access, collect official channel uploads or playlists only from approved active sources. Keep credentials out of reader views, stored candidates and logs.
- [ ] Show quota usage and safe stop reasons. Bound outbound requests and retries. Respect refresh, removal and retention rules. Preserve candidate identity across repeated collections.
- [ ] Contract tests simulate successful collection, revoked access, private or removed items, partial failures and quota exhaustion. A separate permitted smoke run is required before claiming live availability. If verification is unavailable, report that limitation and leave access disabled.
