import Link from "next/link";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
import type { Talk } from "../../../packages/edition";
import { collectionHref } from "./search";
import { TopicChips } from "./topic-chips";
import { AppHeader } from "./app-header";
import {
  formatPublicationTime,
  VideoMetadata,
  YoutubeMetadataNotice,
} from "./video-metadata";
import type { YoutubeMetadata } from "./youtube-metadata";

function WatchMedia({ talk }: { talk: Talk }) {
  const media = talk.playback;

  if (media?.kind === "youtube") {
    return (
      <iframe
        title={talk.title}
        src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&playsinline=1`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if (media?.kind === "local") {
    return (
      <video src={media.src} controls autoPlay muted playsInline>
        Your browser does not support video playback.
      </video>
    );
  }

  if (media?.kind === "link") {
    return <p>This recording can only be watched on YouTube.</p>;
  }

  return <p>Recording unavailable</p>;
}

function Recommendation({ talk, href }: { talk: Talk; href: string }) {
  return (
    <li>
      <Link className="recommendation" href={href}>
        <span className="recommendation-thumb">
          {talk.thumbnail && (
            <img src={talk.thumbnail} width="384" height="216" alt="" />
          )}
          <i className="recommendation-play" aria-hidden>
            <Play size={18} fill="currentColor" />
          </i>
          <span>{talk.duration}</span>
        </span>
        <span className="recommendation-copy">
          <strong>{talk.title}</strong>
          <span>{talk.speaker}</span>
          <VideoMetadata
            views={talk.views}
            published={talk.published}
            publishedAt={talk.publishedAt}
            viewsCheckedAt={talk.viewsCheckedAt}
          />
        </span>
      </Link>
    </li>
  );
}

export function WatchPage({
  talks,
  selectedIndex,
  samples,
  expertId,
  topics,
  query,
  category,
  youtubeMetadata,
  metadataVideoCount,
  watchIndices,
}: {
  talks: Talk[];
  selectedIndex: number;
  samples: boolean;
  expertId?: string;
  topics: string[];
  query?: string;
  category?: string;
  youtubeMetadata?: YoutubeMetadata;
  metadataVideoCount?: number;
  watchIndices?: readonly number[];
}) {
  const talk = talks[selectedIndex];
  const backHref = collectionHref({ samples, expertId, query, category });
  const recommendations = talks
    .map((item, index) => ({ talk: item, index }))
    .filter(({ index }) => index !== selectedIndex);
  const media = talk.playback;

  return (
    <>
      <AppHeader
        query={query}
        view={samples ? "samples" : undefined}
        category={category}
        expertId={expertId}
        inExperts={Boolean(expertId)}
      />
      <main className="watch-page">
        <TopicChips
          topics={topics}
          samples={samples}
          expertId={expertId}
          query={query}
          category={category}
        />
        <nav aria-label="Video collections">
          <Link
            href={collectionHref({ samples: false, query, category })}
            aria-current={!samples ? "page" : undefined}
          >
            Featured talks
          </Link>
          <Link
            href={collectionHref({ samples: true, query, category })}
            aria-current={samples ? "page" : undefined}
          >
            Offline samples
          </Link>
        </nav>
        <Link className="back-to-list" href={backHref}>
          <ArrowLeft size={16} aria-hidden />
          {expertId ? "Back to expert videos" : "Back to talks"}
        </Link>
        <YoutubeMetadataNotice
          metadata={youtubeMetadata}
          videoCount={metadataVideoCount ?? talks.length}
        />
        <div className="watch-layout">
          <section className="watch-content" aria-labelledby="watch-title">
            <div className="watch-player">
              <WatchMedia talk={talk} />
            </div>
            <h1 id="watch-title">{talk.title}</h1>
            <div className="watch-byline">
              <strong>{talk.speaker}</strong>
              <span>{talk.event}</span>
              <span>{talk.duration}</span>
              {talk.level && <span>{talk.level}</span>}
            </div>
            <VideoMetadata
              views={talk.views}
              published={talk.published}
              publishedAt={talk.publishedAt}
              viewsCheckedAt={talk.viewsCheckedAt}
            />
            <p>{talk.description}</p>
            {(media?.kind === "youtube" || media?.kind === "link") && (
              <a
                className="source-link"
                href={`https://www.youtube.com/watch?v=${media.id}`}
              >
                Open in YouTube <ExternalLink size={15} aria-hidden />
              </a>
            )}
            {media?.kind === "link" && (
              <p>Watch this presentation directly on YouTube.</p>
            )}
            <dl className="watch-facts">
              <div>
                <dt>Published</dt>
                <dd>
                  {talk.publishedAt
                    ? formatPublicationTime(talk.publishedAt)
                    : (talk.published ?? "Unknown")}
                </dd>
              </div>
              <div>
                <dt>Presentation date</dt>
                <dd>
                  {talk.presented ?? "Unknown"}
                  {talk.presented &&
                    talk.published &&
                    talk.presented < talk.published &&
                    " · Earlier recording"}
                </dd>
              </div>
            </dl>
            <p>Technical brief unavailable</p>
          </section>
          <aside className="watch-recommendations" aria-label="Related videos">
            <h2>More talks</h2>
            {recommendations.length ? (
              <ul>
                {recommendations.map(({ talk: item, index }) => (
                  <Recommendation
                    key={index}
                    talk={item}
                    href={collectionHref({
                      samples,
                      expertId,
                      query,
                      category,
                      watch: watchIndices?.[index] ?? index,
                    })}
                  />
                ))}
              </ul>
            ) : (
              <p>No other talks in this collection.</p>
            )}
          </aside>
        </div>
      </main>
    </>
  );
}
