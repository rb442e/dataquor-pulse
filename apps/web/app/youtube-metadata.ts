const videoIdPattern = /^[a-zA-Z0-9_-]{11}$/;
const viewCountPattern = /^\d+$/;

type VideoItem = {
  id: string;
  snippet?: { publishedAt?: string };
  statistics?: { viewCount?: string };
};

export type YoutubeMetadata = {
  publicationTimes: ReadonlyMap<string, string>;
  selectedViews: number | null;
  viewsCheckedAt?: string;
  status:
    | "ready"
    | "not-configured"
    | "publication-error"
    | "views-error"
    | "views-unavailable";
  error?: string;
};

type LoaderOptions = {
  apiKey?: string;
  fetcher?: typeof fetch;
};

const maximumIdsPerRequest = 50;

export async function loadYoutubeMetadata(
  videoIds: readonly string[],
  selectedVideoId?: string,
  { apiKey = process.env.YOUTUBE_API_KEY, fetcher = fetch }: LoaderOptions = {},
): Promise<YoutubeMetadata> {
  const ids = [...new Set(videoIds.filter((id) => videoIdPattern.test(id)))];
  if (!apiKey) {
    return {
      publicationTimes: new Map(),
      selectedViews: null,
      status: "not-configured",
    };
  }

  const publicationTimes = new Map<string, string>();
  for (const batch of chunk(ids, maximumIdsPerRequest)) {
    const response = await request(batch, ["snippet"], apiKey, fetcher);
    if (!response.ok) {
      return {
        publicationTimes,
        selectedViews: null,
        status: "publication-error",
        error: response.error,
      };
    }

    for (const item of response.items) {
      const publishedAt = item.snippet?.publishedAt;
      if (publishedAt && Number.isFinite(Date.parse(publishedAt))) {
        publicationTimes.set(item.id, publishedAt);
      }
    }
  }

  if (!selectedVideoId || !ids.includes(selectedVideoId)) {
    return {
      publicationTimes,
      selectedViews: null,
      status: "ready",
    };
  }

  const selected = await request(
    [selectedVideoId],
    ["statistics"],
    apiKey,
    fetcher,
  );
  if (!selected.ok) {
    return {
      publicationTimes,
      selectedViews: null,
      status: "views-error",
      error: selected.error,
    };
  }

  const count = selected.items[0]?.statistics?.viewCount;
  if (count === undefined) {
    return {
      publicationTimes,
      selectedViews: null,
      status: "views-unavailable",
      error: "YouTube did not provide a public view count for this video.",
    };
  }

  return {
    publicationTimes,
    selectedViews: Number.parseInt(count, 10),
    viewsCheckedAt: new Date().toISOString(),
    status: "ready",
  };
}

type ApiResponse =
  { ok: true; items: VideoItem[] } | { ok: false; error: string };

async function request(
  ids: readonly string[],
  parts: readonly ("snippet" | "statistics")[],
  apiKey: string,
  fetcher: typeof fetch,
): Promise<ApiResponse> {
  const url = new URL("https://youtube.googleapis.com/youtube/v3/videos");
  url.searchParams.set("part", parts.join(","));
  url.searchParams.set("id", ids.join(","));
  url.searchParams.set("key", apiKey);

  let response: Response;
  try {
    response = await fetcher(url, { cache: "no-store" });
  } catch {
    return { ok: false, error: "Could not connect to YouTube." };
  }

  if (!response.ok) {
    return {
      ok: false,
      error: `YouTube returned HTTP ${response.status}.`,
    };
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return { ok: false, error: "YouTube returned an unreadable response." };
  }

  if (!isVideoResponse(body)) {
    return { ok: false, error: "YouTube returned unexpected metadata." };
  }

  return { ok: true, items: body.items };
}

function isVideoResponse(value: unknown): value is { items: VideoItem[] } {
  return (
    isRecord(value) &&
    Array.isArray(value.items) &&
    value.items.every(isVideoItem)
  );
}

function isVideoItem(value: unknown): value is VideoItem {
  if (
    !isRecord(value) ||
    typeof value.id !== "string" ||
    !videoIdPattern.test(value.id)
  ) {
    return false;
  }

  const snippet = value.snippet;
  if (
    snippet !== undefined &&
    (!isRecord(snippet) ||
      (snippet.publishedAt !== undefined &&
        typeof snippet.publishedAt !== "string"))
  ) {
    return false;
  }

  const statistics = value.statistics;
  return (
    statistics === undefined ||
    (isRecord(statistics) &&
      (statistics.viewCount === undefined ||
        (typeof statistics.viewCount === "string" &&
          viewCountPattern.test(statistics.viewCount))))
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function chunk<T>(values: readonly T[], size: number): T[][] {
  const batches: T[][] = [];
  for (let index = 0; index < values.length; index += size) {
    batches.push(values.slice(index, index + size));
  }
  return batches;
}
