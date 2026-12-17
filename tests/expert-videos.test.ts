import assert from "node:assert/strict";
import test from "node:test";
import {
  experts,
  selectExpertVideos,
  type ExpertVideoRecord,
} from "../packages/expert-videos";

const candidate = (
  videoId: string,
  overrides: Partial<ExpertVideoRecord> = {},
): ExpertVideoRecord => ({
  expertId: "matt-pocock",
  title: `Talk ${videoId}`,
  speaker: "Matt Pocock",
  uploader: "Verified channel",
  videoId,
  sourceUrl: `https://www.youtube.com/watch?v=${videoId}`,
  published: "2026-12-10",
  durationSeconds: 900,
  primaryCategory: "AI coding",
  views: 10,
  viewsVerified: true,
  viewsPermitted: true,
  metadataVerified: true,
  qualityEligible: true,
  rightsCleared: true,
  publicWatchPageVerified: true,
  embeddedPlaybackVerified: true,
  ...overrides,
});

test("the offline expert directory contains the eighteen approved profiles", () => {
  assert.deepEqual(
    experts.map((expert) => expert.name),
    [
      "Matt Pocock",
      "Andrej Karpathy",
      "Dex Horthy",
      "Harrison Chase",
      "Simon Willison",
      "Lydia Hallie",
      "Andrew Ng",
      "Chip Huyen",
      "swyx",
      "Armin Ronacher",
      "Kent C. Dodds",
      "Barry Zhang",
      "Mario Zechner",
      "Jeremy Howard",
      "Sebastian Raschka",
      "Jim Fan",
      "François Chollet",
      "Ilya Sutskever",
    ],
  );
});

test("expert videos sort newest-first regardless of view counts", () => {
  const result = selectExpertVideos(
    "matt-pocock",
    [
      candidate("aaaaaaaaaaa", {
        published: "2026-12-10",
        views: 100_000,
      }),
      candidate("bbbbbbbbbbb", { published: "2026-12-12", views: 1 }),
      candidate("ccccccccccc", { published: "2026-12-11", views: 50 }),
    ],
    "2026-12-15",
  );

  assert.equal(result.rankingBasis, "verified publication date");
  assert.deepEqual(
    result.videos.map((video) => video.videoId),
    ["bbbbbbbbbbb", "ccccccccccc", "aaaaaaaaaaa"],
  );
});

test("newest-first ordering includes older archive records after recent videos", () => {
  const result = selectExpertVideos(
    "matt-pocock",
    [
      candidate("aaaaaaaaaaa", { published: "2026-12-14", views: 1 }),
      candidate("bbbbbbbbbbb", { published: "2026-12-05", views: 100 }),
      candidate("ccccccccccc", { published: "2026-11-25", views: 200 }),
      candidate("ddddddddddd", { published: "2026-11-01", views: 500 }),
    ],
    "2026-12-15",
  );

  assert.deepEqual(
    result.videos.map((video) => video.videoId),
    ["aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc", "ddddddddddd"],
  );
});

test("videos without verified embedded playback are excluded", () => {
  const result = selectExpertVideos(
    "matt-pocock",
    [
      candidate("aaaaaaaaaaa", { embeddedPlaybackVerified: false }),
      candidate("bbbbbbbbbbb"),
    ],
    "2026-12-15",
  );

  assert.deepEqual(
    result.videos.map((video) => video.videoId),
    ["bbbbbbbbbbb"],
  );
});

test("videos without a verified public watch page are excluded", () => {
  const result = selectExpertVideos(
    "matt-pocock",
    [
      candidate("aaaaaaaaaaa", { publicWatchPageVerified: false }),
      candidate("bbbbbbbbbbb"),
    ],
    "2026-12-15",
  );

  assert.deepEqual(
    result.videos.map((video) => video.videoId),
    ["bbbbbbbbbbb"],
  );
});

test("publication-date ties break by title and then video ID", () => {
  const result = selectExpertVideos(
    "matt-pocock",
    [
      candidate("aaaaaaaaaaa", {
        title: "Beta",
        published: "2026-12-10",
        views: 50,
      }),
      candidate("bbbbbbbbbbb", {
        title: "Alpha",
        published: "2026-12-10",
        views: 50,
      }),
      candidate("ccccccccccc", {
        title: "Newest",
        published: "2026-12-11",
        views: 50,
      }),
    ],
    "2026-12-15",
  );

  assert.deepEqual(
    result.videos.map((video) => video.videoId),
    ["ccccccccccc", "bbbbbbbbbbb", "aaaaaaaaaaa"],
  );
});

test("expert lists return up to ten newest videos subject to category limits", () => {
  const records = Array.from({ length: 12 }, (_, index) => {
    const day = index + 1;
    return candidate(String(day).padStart(11, "0"), {
      published: `2026-12-${String(day).padStart(2, "0")}`,
      primaryCategory:
        day <= 4 ? "Agents" : day <= 8 ? "Machine learning" : "AI coding",
    });
  });
  const result = selectExpertVideos("matt-pocock", records, "2026-12-15");

  assert.equal(result.videos.length, 10);
  assert.deepEqual(
    result.videos.map((video) => video.videoId),
    Array.from({ length: 10 }, (_, index) =>
      String(12 - index).padStart(11, "0"),
    ),
  );
});

test("duplicate IDs are excluded and category caps still allow a short list", () => {
  const result = selectExpertVideos(
    "matt-pocock",
    [
      candidate("aaaaaaaaaaa", { title: "Duplicate one" }),
      candidate("aaaaaaaaaaa", { title: "Duplicate two" }),
      candidate("bbbbbbbbbbb", {
        metadataVerified: false,
        videoId: "bbbbbbbbbbb",
      }),
      candidate("ccccccccccc", {
        primaryCategory: "Agentic AI",
        title: "Other category",
      }),
    ],
    "2026-12-15",
  );

  assert.equal(result.videos.length, 1);
  assert.equal(result.videos[0].videoId, "ccccccccccc");
});

test("the four-per-category limit is retained while an expert may exceed the speaker cap", () => {
  const categoryLimited = [
    candidate("aaaaaaaaaaa", { views: 100, primaryCategory: "AI coding" }),
    candidate("bbbbbbbbbbb", { views: 90, primaryCategory: "AI coding" }),
    candidate("ccccccccccc", { views: 80, primaryCategory: "AI coding" }),
    candidate("ddddddddddd", { views: 70, primaryCategory: "AI coding" }),
    candidate("eeeeeeeeeee", { views: 60, primaryCategory: "AI coding" }),
    candidate("fffffffffff", { views: 1, primaryCategory: "Agentic AI" }),
  ];
  const result = selectExpertVideos(
    "matt-pocock",
    categoryLimited,
    "2026-12-15",
  );

  assert.deepEqual(
    result.videos.map((video) => video.videoId),
    ["aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc", "ddddddddddd", "fffffffffff"],
  );
  assert.ok(result.videos.every((video) => video.speaker === "Matt Pocock"));
});
