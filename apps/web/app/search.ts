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
