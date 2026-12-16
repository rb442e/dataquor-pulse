export const experts = [
  {
    id: "matt-pocock",
    name: "Matt Pocock",
    expertise: "AI coding workflows, agent skills, software engineering",
  },
  {
    id: "andrej-karpathy",
    name: "Andrej Karpathy",
    expertise: "LLM internals, neural networks, AI-native software",
  },
  {
    id: "dex-horthy",
    name: "Dex Horthy",
    expertise: "Context engineering, coding agents, software factories",
  },
  {
    id: "harrison-chase",
    name: "Harrison Chase",
    expertise: "Agent orchestration, LangGraph, agent infrastructure",
  },
  {
    id: "simon-willison",
    name: "Simon Willison",
    expertise: "LLM engineering, tool use, AI security",
  },
  {
    id: "lydia-hallie",
    name: "Lydia Hallie",
    expertise: "Coding agents, developer workflows, model capabilities",
  },
  {
    id: "andrew-ng",
    name: "Andrew Ng",
    expertise: "Agentic workflows, AI applications, machine learning",
  },
  {
    id: "chip-huyen",
    name: "Chip Huyen",
    expertise: "AI engineering, evaluation, production ML systems",
  },
  {
    id: "swyx",
    name: "swyx",
    expertise: "AI engineering, developer tools, technical education",
  },
  {
    id: "armin-ronacher",
    name: "Armin Ronacher",
    expertise: "Python, developer tools, AI-assisted software engineering",
  },
  {
    id: "kent-c-dodds",
    name: "Kent C. Dodds",
    expertise: "Web development, software testing, developer education",
  },
  {
    id: "barry-zhang",
    name: "Barry Zhang",
    expertise: "Agent engineering, AI application development",
  },
  {
    id: "mario-zechner",
    name: "Mario Zechner",
    expertise: "Software engineering, AI coding agents",
  },
  {
    id: "jeremy-howard",
    name: "Jeremy Howard",
    expertise: "Deep learning, machine learning education",
  },
  {
    id: "sebastian-raschka",
    name: "Sebastian Raschka",
    expertise: "Machine learning, deep learning, model evaluation",
  },
  {
    id: "jim-fan",
    name: "Jim Fan",
    expertise: "AI agents, robotics, embodied AI",
  },
  {
    id: "francois-chollet",
    name: "François Chollet",
    expertise: "Deep learning, AI reasoning and evaluation",
  },
  {
    id: "ilya-sutskever",
    name: "Ilya Sutskever",
    expertise: "Deep learning, neural networks, AI research",
  },
] as const;

export type Expert = (typeof experts)[number];

export const expertVideos: readonly ExpertVideoRecord[] = [];

export type ExpertVideoRecord = {
  expertId: string;
  title: string;
  speaker: string;
  uploader: string;
  videoId: string;
  sourceUrl: string;
  published: string;
  durationSeconds: number;
  primaryCategory: string;
  views: number | null;
  viewsVerified: boolean;
  viewsPermitted: boolean;
  metadataVerified: boolean;
  qualityEligible: boolean;
  rightsCleared: boolean;
  embeddedPlaybackVerified: boolean;
};

export type ExpertRankingBasis =
  "permitted public views" | "verified publication date";

export type ExpertVideoSelection = {
  videos: ExpertVideoRecord[];
  rankingBasis: ExpertRankingBasis;
};

const maximumVideosPerExpert = 5;
const maximumVideosPerCategory = 4;
const videoIdPattern = /^[a-zA-Z0-9_-]{11}$/;
const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

export function selectExpertVideos(
  expertId: string,
  records: readonly ExpertVideoRecord[] = expertVideos,
  asOfDate = new Date().toISOString().slice(0, 10),
): ExpertVideoSelection {
  const expert = experts.find((profile) => profile.id === expertId);
  if (!expert) {
    return { videos: [], rankingBasis: "verified publication date" };
  }

  const asOf = parseDate(asOfDate);
  if (asOf === undefined) {
    throw new RangeError("asOfDate must be a valid ISO calendar date");
  }

  const expertRecords = records.filter(
    (record) => record.expertId === expertId,
  );
  const idCounts = new Map<string, number>();
  for (const record of expertRecords) {
    idCounts.set(record.videoId, (idCounts.get(record.videoId) ?? 0) + 1);
  }

  const eligible = expertRecords.filter(
    (record) =>
      idCounts.get(record.videoId) === 1 &&
      isEligible(record, expert.name, asOf),
  );
  const hasPermittedViews =
    eligible.length > 0 &&
    eligible.every(
      (record) =>
        record.viewsVerified &&
        record.viewsPermitted &&
        Number.isSafeInteger(record.views) &&
        (record.views ?? -1) >= 0,
    );
  const rankingBasis: ExpertRankingBasis = hasPermittedViews
    ? "permitted public views"
    : "verified publication date";
  const windows: ExpertVideoRecord[][] = [[], [], [], []];

  for (const record of eligible) {
    const published = parseDate(record.published);
    if (published === undefined) continue;

    const ageInDays = Math.floor((asOf - published) / 86_400_000);
    const windowIndex =
      ageInDays <= 7 ? 0 : ageInDays <= 14 ? 1 : ageInDays <= 30 ? 2 : 3;
    windows[windowIndex].push(record);
  }

  const ordered = windows.flatMap((window) =>
    window.sort((left, right) => compareVideos(left, right, rankingBasis)),
  );
  const categoryCounts = new Map<string, number>();
  const videos: ExpertVideoRecord[] = [];

  for (const record of ordered) {
    const count = categoryCounts.get(record.primaryCategory) ?? 0;
    if (count >= maximumVideosPerCategory) continue;

    videos.push(record);
    categoryCounts.set(record.primaryCategory, count + 1);
    if (videos.length === maximumVideosPerExpert) break;
  }

  return { videos, rankingBasis };
}

function isEligible(
  record: ExpertVideoRecord,
  expertName: string,
  asOf: number,
): boolean {
  const published = parseDate(record.published);
  if (
    !record.metadataVerified ||
    !record.qualityEligible ||
    !record.rightsCleared ||
    !record.embeddedPlaybackVerified ||
    !record.title.trim() ||
    !record.uploader.trim() ||
    !record.primaryCategory.trim() ||
    !Number.isFinite(record.durationSeconds) ||
    record.durationSeconds <= 0 ||
    !videoIdPattern.test(record.videoId) ||
    !record.speaker
      .toLocaleLowerCase()
      .includes(expertName.toLocaleLowerCase()) ||
    published === undefined ||
    published > asOf
  ) {
    return false;
  }

  try {
    const source = new URL(record.sourceUrl);
    return (
      (source.hostname === "youtube.com" ||
        source.hostname === "www.youtube.com") &&
      source.pathname === "/watch" &&
      source.searchParams.get("v") === record.videoId
    );
  } catch {
    return false;
  }
}

function parseDate(date: string): number | undefined {
  if (!isoDatePattern.test(date)) return undefined;
  const timestamp = Date.parse(`${date}T00:00:00.000Z`);
  if (!Number.isFinite(timestamp)) return undefined;
  return new Date(timestamp).toISOString().slice(0, 10) === date
    ? timestamp
    : undefined;
}

function compareVideos(
  left: ExpertVideoRecord,
  right: ExpertVideoRecord,
  rankingBasis: ExpertRankingBasis,
): number {
  if (rankingBasis === "permitted public views") {
    const viewDifference = (right.views ?? 0) - (left.views ?? 0);
    if (viewDifference !== 0) return viewDifference;
  }

  const dateDifference =
    Date.parse(`${right.published}T00:00:00.000Z`) -
    Date.parse(`${left.published}T00:00:00.000Z`);
  if (dateDifference !== 0) return dateDifference;

  const titleDifference = left.title.localeCompare(right.title);
  return titleDifference || left.videoId.localeCompare(right.videoId);
}
