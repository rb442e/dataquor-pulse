import Link from "next/link";
import { AppHeader } from "../app-header";
import { experts } from "../../../../packages/expert-videos";
import { ExpertVideoFilters } from "../expert-video-filters";
import type { ExpertVideoOption } from "../expert-video-filters";
import { expertTalksForProfile } from "../expert-talks";
import {
  limitExpertTalks,
  sortTalksNewestFirst,
  watchIndicesForDisplayOrder,
} from "../search";
import { YoutubeMetadataNotice } from "../video-metadata";
import { loadYoutubeMetadata } from "../youtube-metadata";

const expertVideos: ExpertVideoOption[] = experts.flatMap((expert) => {
  const { talks } = expertTalksForProfile(expert.id);
  const visibleTalks = limitExpertTalks(sortTalksNewestFirst(talks));
  const watchIndices = watchIndicesForDisplayOrder(talks, visibleTalks);

  return visibleTalks.map((talk, index) => ({
    expertId: expert.id,
    expertName: expert.name,
    talk,
    watchIndex: watchIndices[index],
  }));
});

export default async function ExpertsDirectory() {
  const videoIds = expertVideos.flatMap(({ talk }) =>
    talk.playback?.kind === "youtube" ? [talk.playback.id] : [],
  );
  const metadata = videoIds.length
    ? await loadYoutubeMetadata(videoIds)
    : undefined;
  const videos = expertVideos.map((video) => {
    const id =
      video.talk.playback?.kind === "youtube"
        ? video.talk.playback.id
        : undefined;
    const publishedAt = id ? metadata?.publicationTimes.get(id) : undefined;
    return publishedAt
      ? { ...video, talk: { ...video.talk, publishedAt } }
      : video;
  });
  const publicationDatesAvailable = videos.some(
    ({ talk }) => talk.publishedAt || talk.published,
  );

  return (
    <>
      <AppHeader inExperts />
      <main className="wrap experts-page">
        <YoutubeMetadataNotice metadata={metadata} videoCount={videoIds.length} />
        <div className="intro flex items-end justify-between">
          <div>
            <h1>Experts</h1>
            <p className="subtitle">
              Browse verified expert archives and Featured talks already
              attributed to these practitioners.
            </p>
          </div>
          <span className="count">{experts.length} experts</span>
        </div>
        <ExpertVideoFilters
          videos={videos}
          publicationDatesAvailable={publicationDatesAvailable}
        />
        <div className="expert-grid">
          {experts.map((expert) => (
            <article className="expert-card" key={expert.id}>
              <h2>
                <Link href={`/experts/${expert.id}`}>{expert.name}</Link>
              </h2>
              <p>{expert.expertise}</p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
