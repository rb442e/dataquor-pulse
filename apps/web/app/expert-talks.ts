import { featured } from "./featured";
import { hasAppPlayback } from "./search";
import {
  experts,
  selectExpertVideos,
  type ExpertVideoRecord,
} from "../../../packages/expert-videos";
import type { Talk } from "../../../packages/edition";

export function expertTalksForProfile(expertId: string): {
  talks: Talk[];
  usingFeaturedFallback: boolean;
} {
  const catalogTalks = selectExpertVideos(expertId).videos
    .map(expertVideoToTalk)
    .filter(hasAppPlayback);
  if (catalogTalks.length) {
    return { talks: catalogTalks, usingFeaturedFallback: false };
  }

  const expert = experts.find((profile) => profile.id === expertId);
  const talks = expert
    ? featured.filter(
        (talk) =>
          hasAppPlayback(talk) &&
          talk.speaker
            .toLocaleLowerCase()
            .includes(expert.name.toLocaleLowerCase()),
      )
    : [];
  return { talks, usingFeaturedFallback: true };
}

function expertVideoToTalk(record: ExpertVideoRecord): Talk {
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
