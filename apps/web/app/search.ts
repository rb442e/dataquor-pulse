import type { Talk } from "../../../packages/edition";

export type CollectionFilters = {
  samples: boolean;
  expertId?: string;
  query?: string;
  category?: string;
  watch?: number;
};

export function collectionHref({
  samples,
  expertId,
  query,
  category,
  watch,
}: CollectionFilters) {
  const params = new URLSearchParams();
  if (!expertId && samples) params.set("view", "samples");
  if (query?.trim()) params.set("q", query.trim());
  if (category) params.set("category", category);
  if (watch !== undefined) params.set("watch", String(watch));
  const search = params.toString();
  const path = expertId ? `/experts/${encodeURIComponent(expertId)}` : "/";
  return search ? `${path}?${search}` : path;
}

export function hasAppPlayback(talk: Talk) {
  return talk.playback?.kind === "youtube" || talk.playback?.kind === "local";
}

export function sortTalksNewestFirst(talks: readonly Talk[]): Talk[] {
  return talks
    .map((talk, index) => ({
      talk,
      index,
      publishedAt: parsePublicationTime(talk),
    }))
    .sort((left, right) => {
      if (left.publishedAt === undefined) {
        return right.publishedAt === undefined ? left.index - right.index : 1;
      }
      if (right.publishedAt === undefined) return -1;
      return right.publishedAt - left.publishedAt || left.index - right.index;
    })
    .map(({ talk }) => talk);
}

function parsePublicationTime(talk: Talk): number | undefined {
  for (const publication of [talk.publishedAt, talk.published]) {
    if (!publication) continue;

    const timestamp = Date.parse(publication);
    if (Number.isFinite(timestamp)) return timestamp;
  }
  return undefined;
}

export function filterTalks(talks: Talk[], query?: string, category?: string) {
  const terms = query?.toLowerCase().trim().split(/\s+/).filter(Boolean) ?? [];
  return talks
    .map((talk, index) => ({ talk, index }))
    .filter(({ talk }) => {
      if (category && talk.category !== category) return false;
      if (!terms.length) return true;

      const searchable = [
        talk.title,
        talk.description,
        talk.speaker,
        talk.event,
        talk.category,
        talk.level,
        talk.duration,
        talk.published,
        talk.presented,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
}
