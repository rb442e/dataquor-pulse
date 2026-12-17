import { notFound } from "next/navigation";
import { AppHeader } from "../../app-header";
import { Selection } from "../../selection";
import { TopicChips } from "../../topic-chips";
import { WatchPage } from "../../watch-page";
import { collectionHref, filterTalks, hasAppPlayback } from "../../search";
import {
  experts,
  selectExpertVideos,
  type ExpertVideoRecord,
} from "../../../../../packages/expert-videos";
import type { Talk } from "../../../../../packages/edition";
import { YoutubeMetadataNotice } from "../../video-metadata";
import { loadYoutubeMetadata } from "../../youtube-metadata";

function asTalk(record: ExpertVideoRecord): Talk {
  const totalSeconds = record.durationSeconds;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    title: record.title,
    speaker: record.speaker,
    event: record.uploader,
    duration: hours
      ? `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      : `${minutes}:${String(seconds).padStart(2, "0")}`,
    views: null,
    category: record.primaryCategory,
    thumbnail: null,
    description: "",
    published: record.published,
    playback: { kind: "youtube", id: record.videoId },
  };
}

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
  const selection = selectExpertVideos(expertId);
  const playableTalks = selection.videos.map(asTalk).filter(hasAppPlayback);
  const selectedIndex =
    filters.watch && /^\d+$/.test(filters.watch) ? Number(filters.watch) : -1;
  const selectedVideoId =
    Number.isSafeInteger(selectedIndex) &&
    selectedIndex >= 0 &&
    selectedIndex < playableTalks.length &&
    playableTalks[selectedIndex].playback?.kind === "youtube"
      ? playableTalks[selectedIndex].playback.id
      : undefined;
  const metadata = playableTalks.length
    ? await loadYoutubeMetadata(
        playableTalks.flatMap((talk) =>
          talk.playback?.kind === "youtube" ? [talk.playback.id] : [],
        ),
        selectedVideoId,
      )
    : undefined;
  const talks = playableTalks.map((talk) => {
    const id = talk.playback?.kind === "youtube" ? talk.playback.id : undefined;
    const isSelected = id !== undefined && id === selectedVideoId;
    return {
      ...talk,
      publishedAt: id ? metadata?.publicationTimes.get(id) : undefined,
      views: isSelected ? (metadata?.selectedViews ?? null) : null,
      viewsCheckedAt: isSelected ? metadata?.viewsCheckedAt : undefined,
    };
  });
  const topics = [...new Set(talks.map((talk) => talk.category))];
  const visibleTalks = filterTalks(talks, query, category);

  if (
    Number.isSafeInteger(selectedIndex) &&
    selectedIndex >= 0 &&
    selectedIndex < talks.length
  ) {
    return (
      <WatchPage
        talks={talks}
        selectedIndex={selectedIndex}
        samples={false}
        expertId={expertId}
        topics={topics}
        query={query}
        category={category}
        youtubeMetadata={metadata}
        metadataVideoCount={talks.length}
      />
    );
  }

  const isUncatalogued = talks.length === 0;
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
        <YoutubeMetadataNotice metadata={metadata} videoCount={talks.length} />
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
            <p className="ranking-basis">
              Newest first by {selection.rankingBasis}
            </p>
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
              The curated catalog has no videos for {expert.name} that meet the
              verification and in-app playback requirements yet.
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
                watch: index,
              })}
            />
          ))
        )}
      </main>
    </>
  );
}
