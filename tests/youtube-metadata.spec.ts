import { expect, test } from "@playwright/test";
import { loadYoutubeMetadata } from "../apps/web/app/youtube-metadata";
import {
  formatPublicationTime,
  formatVideoAge,
} from "../apps/web/app/video-metadata";

test("fetches publication times separately from the selected video's count", async () => {
  const calls: URL[] = [];
  const responses = [
    {
      items: [
        {
          id: "aaaaaaaaaaa",
          snippet: { publishedAt: "2026-12-15T13:05:00Z" },
        },
        {
          id: "bbbbbbbbbbb",
          snippet: { publishedAt: "2026-12-14T09:30:00Z" },
        },
      ],
    },
    {
      items: [{ id: "bbbbbbbbbbb", statistics: { viewCount: "77700" } }],
    },
  ];

  const result = await loadYoutubeMetadata(
    ["aaaaaaaaaaa", "bbbbbbbbbbb"],
    "bbbbbbbbbbb",
    {
      apiKey: "test-key",
      fetcher: async (input) => {
        calls.push(new URL(input.toString()));
        return Response.json(responses.shift());
      },
    },
  );

  expect(result.status).toBe("ready");
  expect(result.publicationTimes.get("aaaaaaaaaaa")).toBe(
    "2026-12-15T13:05:00Z",
  );
  expect(result.selectedViews).toBe(77_700);
  expect(calls).toHaveLength(2);
  expect(calls[0].searchParams.get("part")).toBe("snippet");
  expect(calls[0].searchParams.get("id")).toBe("aaaaaaaaaaa,bbbbbbbbbbb");
  expect(calls[1].searchParams.get("part")).toBe("statistics");
  expect(calls[1].searchParams.get("id")).toBe("bbbbbbbbbbb");
});

test("does not call YouTube when the local API key is missing", async () => {
  let called = false;
  const result = await loadYoutubeMetadata(["aaaaaaaaaaa"], undefined, {
    apiKey: "",
    fetcher: async () => {
      called = true;
      return Response.json({ items: [] });
    },
  });

  expect(result.status).toBe("not-configured");
  expect(called).toBe(false);
});

test("shows exact publication time and relative age for API timestamps", () => {
  expect(formatPublicationTime("2026-12-15T13:05:00Z")).toContain("2026");
  expect(
    formatVideoAge("2026-12-16T12:00:00Z", new Date("2026-12-16T13:05:00Z")),
  ).toBe("1h ago");
  expect(formatVideoAge("2026-12-16", new Date("2026-12-16T13:05:00Z"))).toBe(
    "today",
  );
});
