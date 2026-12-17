import { CalendarDays, Layers } from "lucide-react";
import { today } from "../../../packages/edition";

import { Selection } from "./selection";
import { featured } from "./featured";
import { WatchPage } from "./watch-page";
import { TopicChips } from "./topic-chips";
import {
  collectionHref,
  filterTalks,
  hasAppPlayback,
  sortTalksNewestFirst,
} from "./search";
import { AppHeader } from "./app-header";
import { loadYoutubeMetadata } from "./youtube-metadata";
import { YoutubeMetadataNotice } from "./video-metadata";

export default async function Today({
  searchParams,
}: {
  searchParams: Promise<{
    view?: string;
    watch?: string;
    q?: string;
    category?: string;
  }>;
}) {
  const params = await searchParams;
  const samples = params.view === "samples";
  const query = params.q?.trim() || undefined;
  const category = params.category || undefined;
  const origin = process.env.RADAR_API ?? "http://127.0.0.1:4040";
  const response = await fetch(`${origin}/editions/today`, {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Edition unavailable");
  const { day, talks: edition } = today.parse(await response.json());
  const candidates = samples ? edition : featured;
  const playableTalks = candidates?.filter(hasAppPlayback);
  const selectedIndex =
    params.watch && /^\d+$/.test(params.watch) ? Number(params.watch) : -1;
  const originalIndexByVideoId = new Map<string, number>();
  playableTalks?.forEach((talk, index) => {
    if (talk.playback?.kind === "youtube") {
      originalIndexByVideoId.set(talk.playback.id, index);
    }
  });
  const selectedVideoId =
    !samples &&
    playableTalks &&
    Number.isSafeInteger(selectedIndex) &&
    selectedIndex >= 0 &&
    selectedIndex < playableTalks.length &&
    playableTalks[selectedIndex].playback?.kind === "youtube"
      ? playableTalks[selectedIndex].playback.id
      : undefined;
  const metadata = samples
    ? undefined
    : await loadYoutubeMetadata(
        featured.flatMap((talk) =>
          talk.playback?.kind === "youtube" ? [talk.playback.id] : [],
        ),
        selectedVideoId,
      );
  const talks = playableTalks?.map((talk) => {
    const id = talk.playback?.kind === "youtube" ? talk.playback.id : undefined;
    const isSelected = id !== undefined && id === selectedVideoId;
    return {
      ...talk,
      publishedAt: id ? metadata?.publicationTimes.get(id) : undefined,
      views: isSelected ? (metadata?.selectedViews ?? talk.views) : null,
      viewsCheckedAt: isSelected ? metadata?.viewsCheckedAt : undefined,
    };
  });
  const orderedTalks = talks && !samples ? sortTalksNewestFirst(talks) : talks;
  const topics = [...new Set(orderedTalks?.map((talk) => talk.category) ?? [])];
  const visibleTalks = orderedTalks
    ? filterTalks(orderedTalks, query, category)
    : undefined;
  if (
    talks &&
    Number.isSafeInteger(selectedIndex) &&
    selectedIndex >= 0 &&
    selectedIndex < talks.length
  ) {
    return (
      <WatchPage
        talks={talks}
        selectedIndex={selectedIndex}
        samples={samples}
        topics={topics}
        query={query}
        category={category}
        youtubeMetadata={metadata}
        metadataVideoCount={featured.length}
      />
    );
  }
  return (
    <>
      <AppHeader
        query={query}
        view={samples ? "samples" : undefined}
        category={category}
      />
      <main className="wrap">
        {!samples && (
          <YoutubeMetadataNotice
            metadata={metadata}
            videoCount={featured.length}
          />
        )}
        <TopicChips
          topics={topics}
          samples={samples}
          query={query}
          category={category}
        />
        <nav aria-label="Video collections">
          <a
            href={collectionHref({ samples: false, query, category })}
            aria-current={!samples ? "page" : undefined}
          >
            Featured talks
          </a>
          <a
            href={collectionHref({ samples: true, query, category })}
            aria-current={samples ? "page" : undefined}
          >
            Offline samples
          </a>
        </nav>
        <div className="intro flex items-end justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1>
                {query
                  ? "Search results"
                  : samples
                    ? "Today"
                    : "Featured talks"}
              </h1>
              {samples && <span className="sample">Sample edition</span>}
            </div>
            {samples ? (
              <time dateTime={day} className="flex items-center gap-2">
                <CalendarDays size={16} aria-hidden />
                {new Date(day).toLocaleDateString("en-US", {
                  timeZone: "UTC",
                  dateStyle: "full",
                })}
              </time>
            ) : (
              <p className="subtitle">
                {query
                  ? `Results for "${query}"`
                  : "From the AI Engineer archive"}
              </p>
            )}
          </div>
          {visibleTalks && (
            <span className="count flex items-center gap-2">
              <Layers aria-hidden size={16} />
              {visibleTalks.length}{" "}
              {visibleTalks.length === 1 ? "video" : "videos"}
            </span>
          )}
        </div>
        {!orderedTalks?.length && (
          <section>
            <h2>
              {!candidates
                ? "Awaiting publication"
                : candidates.length === 0
                  ? "No selections today"
                  : "No playable videos"}
            </h2>
            <p>
              {!candidates
                ? "Today's edition hasn't been published yet."
                : candidates.length === 0
                  ? "No talks qualified for this edition."
                  : "This collection has no videos with in-app playback."}
            </p>
          </section>
        )}
        {orderedTalks &&
          orderedTalks.length > 0 &&
          visibleTalks?.length === 0 && (
            <section>
              <h2>No talks found</h2>
              <p>Try a different search or topic.</p>
            </section>
          )}
        {visibleTalks?.map(({ talk, index }) => (
          <Selection
            key={index}
            talk={talk}
            href={collectionHref({
              samples,
              query,
              category,
              watch:
                talk.playback?.kind === "youtube"
                  ? (originalIndexByVideoId.get(talk.playback.id) ?? index)
                  : index,
            })}
          />
        ))}
      </main>
    </>
  );
}
