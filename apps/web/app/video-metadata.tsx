import { Eye } from "lucide-react";
import type { Talk } from "../../../packages/edition";
import type { YoutubeMetadata } from "./youtube-metadata";

type VideoMetadataProps = Pick<
  Talk,
  "views" | "published" | "publishedAt" | "viewsCheckedAt"
>;

export function formatVideoAge(published: string, now = new Date()): string {
  if (published.includes("T")) {
    const elapsedMinutes = Math.floor(
      (now.getTime() - Date.parse(published)) / 60_000,
    );
    if (elapsedMinutes < 0) return "upcoming";
    if (elapsedMinutes < 60) return `${elapsedMinutes}m ago`;
    if (elapsedMinutes < 1_440) {
      return `${Math.floor(elapsedMinutes / 60)}h ago`;
    }
  }

  const publishedAt = Date.parse(`${published.slice(0, 10)}T00:00:00.000Z`);
  const today = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );
  const ageInDays = Math.floor((today - publishedAt) / 86_400_000);

  if (ageInDays < 0) return "upcoming";
  if (ageInDays === 0) return "today";
  if (ageInDays < 7) return `${ageInDays}d ago`;
  if (ageInDays < 30) return `${Math.floor(ageInDays / 7)}w ago`;
  if (ageInDays < 365) return `${Math.floor(ageInDays / 30)}mo ago`;
  return `${Math.floor(ageInDays / 365)}y ago`;
}

export function formatViewCount(views: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(views);
}

export function VideoMetadata({
  views,
  published,
  publishedAt,
  viewsCheckedAt,
}: VideoMetadataProps) {
  const publication = publishedAt ?? published;
  if (views === null && !publication) return null;

  return (
    <span className="video-metadata">
      {views !== null && (
        <span className="views">
          <Eye size={14} aria-hidden />
          {formatViewCount(views)} views
          {viewsCheckedAt && (
            <span className="views-checked">
              · checked {formatPublicationTime(viewsCheckedAt)}
            </span>
          )}
        </span>
      )}
      {publication && (
        <time dateTime={publication} title={`Published ${publication}`}>
          {publishedAt
            ? `Published ${formatPublicationTime(publishedAt)} · ${formatVideoAge(publishedAt)}`
            : formatVideoAge(publication)}
        </time>
      )}
    </span>
  );
}

export function YoutubeMetadataNotice({
  metadata,
  videoCount,
}: {
  metadata?: YoutubeMetadata;
  videoCount: number;
}) {
  if (!metadata || videoCount === 0) return null;

  let message: string | undefined;
  if (metadata.status === "not-configured") {
    message =
      "To show publication times and the selected video's view count, run ./scripts/setup-youtube-api.sh from the repository root, then restart the app.";
  } else if (metadata.status === "publication-error") {
    message = `YouTube publication metadata could not be refreshed: ${metadata.error}`;
  } else if (metadata.status === "views-error") {
    message = `Publication times loaded, but the selected video's view count could not be refreshed: ${metadata.error}`;
  } else if (metadata.status === "views-unavailable") {
    message = metadata.error;
  } else if (metadata.publicationTimes.size < videoCount) {
    message = `YouTube returned publication times for ${metadata.publicationTimes.size} of ${videoCount} videos.`;
  }

  return message ? (
    <p className="metadata-notice" role="status">
      {message}
    </p>
  ) : null;
}

export function formatPublicationTime(timestamp: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(timestamp));
}
