import Link from "next/link";
import { Play } from "lucide-react";
import type { Talk } from "../../../packages/edition";
import { VideoMetadata } from "./video-metadata";

export function Selection({ talk, href }: { talk: Talk; href: string }) {
  const media = talk.playback;

  return (
    <article>
      <div className="copy">
        <div className="category">{talk.category}</div>
        <h2>
          <Link className="open-card" href={href}>
            {talk.title}
          </Link>
        </h2>
        {talk.description && <p>{talk.description}</p>}
        <div className="details flex items-center flex-wrap">
          <strong>{talk.speaker}</strong>
          <span>{talk.event}</span>
        </div>
      </div>
      <Link
        href={href}
        className="cover relative"
        aria-label={`Watch ${talk.title}`}
      >
        {talk.thumbnail && (
          <img src={talk.thumbnail} width="384" height="216" alt="" />
        )}
        <span>{talk.duration}</span>
        {media && media.kind !== "unavailable" && (
          <i aria-hidden>
            <Play size={17} fill="currentColor" />
          </i>
        )}
      </Link>
      <VideoMetadata
        views={talk.views}
        published={talk.published}
        publishedAt={talk.publishedAt}
        viewsCheckedAt={talk.viewsCheckedAt}
      />
    </article>
  );
}
