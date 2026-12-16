import Link from "next/link";
import { Eye, Play } from "lucide-react";
import type { Talk } from "../../../packages/edition";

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
      </div>
      <div className="details flex items-center flex-wrap">
        <strong>{talk.speaker}</strong>
        <span>{talk.event}</span>
        {talk.views !== null && (
          <span className="views inline-flex items-center">
            <Eye size={14} aria-hidden />
            {talk.views.toLocaleString("en-US")} views
          </span>
        )}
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
    </article>
  );
}
