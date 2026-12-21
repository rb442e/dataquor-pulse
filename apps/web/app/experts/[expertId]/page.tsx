import { notFound } from "next/navigation";
import { AppHeader } from "../../app-header";
import { Selection } from "../../selection";
import { TopicChips } from "../../topic-chips";
import { WatchPage } from "../../watch-page";
import {
  collectionHref,
  filterTalks,
  hasAppPlayback,
  limitExpertTalks,
  sortTalksNewestFirst,
  watchIndicesForDisplayOrder,
} from "../../search";
import { experts } from "../../../../../packages/expert-videos";
import { expertTalksForProfile } from "../../expert-talks";
import { YoutubeMetadataNotice } from "../../video-metadata";
import { loadYoutubeMetadata } from "../../youtube-metadata";

export default async function ExpertProfile({
  params,
  searchParams,
}: {
  params: Promise<{ expertId: string }>;
  searchParams: Promise<{
    watch?: string;
    q?: string;
    category?: string;
  }>;
}) {
  const [{ expertId }, filters] = await Promise.all([params, searchParams]);
  const expert = experts.find((profile) => profile.id === expertId);
  if (!expert) notFound();

  const query = filters.q?.trim() || undefined;
  const category = filters.category || undefined;
  const { talks: candidateTalks, usingFeaturedFallback } =
    expertTalksForProfile(expertId);
  const originalIndexByVideoId = new Map<string, number>();
  candidateTalks.forEach((talk, index) => {
    if (talk.playback?.kind === "youtube") {
      originalIndexByVideoId.set(talk.playback.id, index);
    }
  });
  const selectedIndex =
    filters.watch && /^\d+$/.test(filters.watch) ? Number(filters.watch) : -1;
  const selectedVideoId =
    Number.isSafeInteger(selectedIndex) &&
    selectedIndex >= 0 &&
    selectedIndex < candidateTalks.length &&
    candidateTalks[selectedIndex].playback?.kind === "youtube"
      ? candidateTalks[selectedIndex].playback.id
      : undefined;
  const metadata = candidateTalks.length
    ? await loadYoutubeMetadata(
        candidateTalks.flatMap((talk) =>
          talk.playback?.kind === "youtube" ? [talk.playback.id] : [],
        ),
        selectedVideoId,
      )
    : undefined;
  const talks = candidateTalks.map((talk) => {
    const id = talk.playback?.kind === "youtube" ? talk.playback.id : undefined;
    const isSelected = id !== undefined && id === selectedVideoId;
    return {
      ...talk,
      publishedAt: id ? metadata?.publicationTimes.get(id) : undefined,
      views: isSelected ? (metadata?.selectedViews ?? null) : null,
      viewsCheckedAt: isSelected ? metadata?.viewsCheckedAt : undefined,
    };
  });
  const orderedTalks = sortTalksNewestFirst(talks);
  const displayTalks = usingFeaturedFallback
    ? limitExpertTalks(orderedTalks)
    : orderedTalks;
  const watchIndices = watchIndicesForDisplayOrder(
    candidateTalks,
    displayTalks,
  );
  const selectedDisplayIndex = selectedVideoId
    ? displayTalks.findIndex(
        (talk) =>
          talk.playback?.kind === "youtube" &&
          talk.playback.id === selectedVideoId,
      )
    : -1;
  const topics = [...new Set(displayTalks.map((talk) => talk.category))];
  const visibleTalks = filterTalks(displayTalks, query, category);
  const rankingBasis = usingFeaturedFallback
    ? metadata?.publicationTimes.size
      ? "existing Featured talks, ordered by publication date when available"
      : "existing Featured list order (publication dates unavailable)"
    : "verified publication date";

  if (selectedDisplayIndex >= 0) {
    return (
      <WatchPage
        talks={displayTalks}
        selectedIndex={selectedDisplayIndex}
        samples={false}
        expertId={expertId}
        topics={topics}
        query={query}
        category={category}
        youtubeMetadata={metadata}
        metadataVideoCount={candidateTalks.length}
        watchIndices={watchIndices}
      />
    );
  }

  const isUncatalogued = displayTalks.length === 0;
  const hasFilters = Boolean(query || category);

  return (
    <>
      <AppHeader
        query={query}
        category={category}
        expertId={expertId}
        inExperts
      />
      <main className="wrap experts-page">
        <YoutubeMetadataNotice
          metadata={metadata}
          videoCount={candidateTalks.length}
        />
        <TopicChips
          topics={topics}
          samples={false}
          expertId={expertId}
          query={query}
          category={category}
        />
        <div className="intro flex items-end justify-between">
          <div>
            <h1>{expert.name}</h1>
            <p className="subtitle">{expert.expertise}</p>
            <p className="ranking-basis">{rankingBasis}</p>
          </div>
          <span className="count">
            {visibleTalks.length}{" "}
            {visibleTalks.length === 1 ? "video" : "videos"}
          </span>
        </div>
        {isUncatalogued ? (
          <section className="empty-state">
            <h2>No verified playable videos</h2>
            <p>
              No videos for {expert.name} are in the verified catalog or the
              current Featured collection yet.
            </p>
            <div className="empty-actions">
              {hasFilters && (
                <a href={collectionHref({ samples: false, expertId })}>
                  Reset filters
                </a>
              )}
              <a href="/experts">Back to Experts</a>
            </div>
          </section>
        ) : visibleTalks.length === 0 ? (
          <section className="empty-state">
            <h2>No videos match these filters</h2>
            <p>
              Try a different keyword or topic, or clear the filters to see all
              verified videos from {expert.name}.
            </p>
            <div className="empty-actions">
              <a href={collectionHref({ samples: false, expertId })}>
                Clear filters
              </a>
              <a href="/experts">Back to Experts</a>
            </div>
          </section>
        ) : (
          visibleTalks.map(({ talk, index }) => (
            <Selection
              key={talk.playback?.kind === "youtube" ? talk.playback.id : index}
              talk={talk}
              href={collectionHref({
                samples: false,
                expertId,
                query,
                category,
                watch:
                  talk.playback?.kind === "youtube"
                    ? (originalIndexByVideoId.get(talk.playback.id) ?? index)
                    : index,
              })}
            />
          ))
        )}
      </main>
    </>
  );
}
