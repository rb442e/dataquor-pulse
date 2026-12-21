"use client";

import { useState } from "react";
import type { Talk } from "../../../packages/edition";
import { Selection } from "./selection";

export type ExpertVideoOption = {
  expertId: string;
  expertName: string;
  watchIndex: number;
  talk: Talk;
};

type Filters = {
  expertId: string;
  category: string;
  source: string;
  publishedFrom: string;
  publishedTo: string;
  minimumDuration: string;
  maximumDuration: string;
};

const emptyFilters: Filters = {
  expertId: "",
  category: "",
  source: "",
  publishedFrom: "",
  publishedTo: "",
  minimumDuration: "",
  maximumDuration: "",
};

export function ExpertVideoFilters({
  videos,
  publicationDatesAvailable,
}: {
  videos: ExpertVideoOption[];
  publicationDatesAvailable: boolean;
}) {
  const [filters, setFilters] = useState(emptyFilters);
  const categories = [...new Set(videos.map(({ talk }) => talk.category))].sort();
  const sources = [...new Set(videos.map(({ talk }) => talk.event))].sort();
  const filteredVideos = videos.filter(({ expertId, talk }) => {
    if (filters.expertId && expertId !== filters.expertId) return false;
    if (filters.category && talk.category !== filters.category) return false;
    if (filters.source && talk.event !== filters.source) return false;

    const duration = durationInMinutes(talk.duration);
    if (
      filters.minimumDuration &&
      (duration === undefined || duration < Number(filters.minimumDuration))
    ) {
      return false;
    }
    if (
      filters.maximumDuration &&
      (duration === undefined || duration > Number(filters.maximumDuration))
    ) {
      return false;
    }

    if (filters.publishedFrom || filters.publishedTo) {
      const published = (talk.publishedAt ?? talk.published)?.slice(0, 10);
      if (!published) return false;
      if (filters.publishedFrom && published < filters.publishedFrom) {
        return false;
      }
      if (filters.publishedTo && published > filters.publishedTo) {
        return false;
      }
    }

    return true;
  });

  function updateFilter<Key extends keyof Filters>(
    key: Key,
    value: Filters[Key],
  ) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <section className="expert-video-browser" aria-labelledby="expert-videos">
      <div className="expert-video-browser-heading">
        <div>
          <h2 id="expert-videos">Expert videos</h2>
          <p>Filter playable videos already included in the app.</p>
        </div>
        <span className="count">
          {filteredVideos.length}{" "}
          {filteredVideos.length === 1 ? "video" : "videos"}
        </span>
      </div>

      <fieldset className="expert-video-filters">
        <legend>Filter expert videos</legend>
        <label>
          Expert
          <select
            value={filters.expertId}
            onChange={(event) => updateFilter("expertId", event.target.value)}
          >
            <option value="">All experts</option>
            {[...new Map(videos.map((video) => [video.expertId, video])).values()]
              .sort((left, right) =>
                left.expertName.localeCompare(right.expertName),
              )
              .map(({ expertId, expertName }) => (
                <option key={expertId} value={expertId}>
                  {expertName}
                </option>
              ))}
          </select>
        </label>
        <label>
          Topic / category
          <select
            value={filters.category}
            onChange={(event) => updateFilter("category", event.target.value)}
          >
            <option value="">All topics</option>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Channel / event
          <select
            value={filters.source}
            onChange={(event) => updateFilter("source", event.target.value)}
          >
            <option value="">All channels / events</option>
            {sources.map((source) => (
              <option key={source}>{source}</option>
            ))}
          </select>
        </label>
        <label>
          Published from
          <input
            type="date"
            value={filters.publishedFrom}
            disabled={!publicationDatesAvailable}
            onChange={(event) =>
              updateFilter("publishedFrom", event.target.value)
            }
          />
        </label>
        <label>
          Published through
          <input
            type="date"
            value={filters.publishedTo}
            disabled={!publicationDatesAvailable}
            onChange={(event) =>
              updateFilter("publishedTo", event.target.value)
            }
          />
        </label>
        <label>
          Minimum duration (minutes)
          <input
            type="number"
            min="0"
            step="1"
            value={filters.minimumDuration}
            onChange={(event) =>
              updateFilter("minimumDuration", event.target.value)
            }
          />
        </label>
        <label>
          Maximum duration (minutes)
          <input
            type="number"
            min="0"
            step="1"
            value={filters.maximumDuration}
            onChange={(event) =>
              updateFilter("maximumDuration", event.target.value)
            }
          />
        </label>
        <button
          type="button"
          className="reset-video-filters"
          onClick={() => setFilters(emptyFilters)}
        >
          Reset filters
        </button>
        {!publicationDatesAvailable && (
          <p className="filter-note">
            Publication-date filters stay off until official YouTube timestamps
            are available for these videos. Topic, channel, and duration
            filters still use the videos already in the app.
          </p>
        )}
      </fieldset>

      <div
        className="expert-video-results"
        role="region"
        aria-label="Expert video results"
        aria-live="polite"
      >
        {filteredVideos.length ? (
          filteredVideos.map(({ expertId, expertName, watchIndex, talk }) => (
            <div
              className="expert-video-result"
              key={`${expertId}-${talk.playback?.kind === "youtube" ? talk.playback.id : talk.title}`}
            >
              <p className="expert-video-owner">
                From{" "}
                <a href={`/experts/${expertId}`}>{expertName}</a>
              </p>
              <Selection
                talk={talk}
                href={`/experts/${expertId}?watch=${watchIndex}`}
              />
            </div>
          ))
        ) : (
          <p className="empty-video-results">
            No videos match these filters. Try changing or resetting a filter.
          </p>
        )}
      </div>
    </section>
  );
}

function durationInMinutes(duration: string): number | undefined {
  const clock = duration.match(/^(\d+):(\d{2})(?::(\d{2}))?$/);
  if (clock) {
    if (clock[3] !== undefined) {
      return Number(clock[1]) * 60 + Number(clock[2]) + Number(clock[3]) / 60;
    }
    return Number(clock[1]) + Number(clock[2]) / 60;
  }

  const hours = duration.match(/(\d+)\s*hr/);
  const minutes = duration.match(/(\d+)\s*min/);
  if (!hours && !minutes) return undefined;
  return Number(hours?.[1] ?? 0) * 60 + Number(minutes?.[1] ?? 0);
}
