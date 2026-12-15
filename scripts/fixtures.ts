import type { Talk } from "../packages/edition.ts";

export const talks: Talk[] = [
  {
    title: "Building agents that recover from failure",
    speaker: "Mira Chen",
    event: "Systems Forum",
    duration: "24:18",
    views: 12480,
    category: "Agentic AI",
    thumbnail: "/orbit.svg",
    description:
      "Retry failed tool calls and resume long-running tasks without repeating side effects.",
  },
  {
    title: "When more context makes answers worse",
    speaker: "Jon Bell",
    event: "Applied AI Summit",
    duration: "38:04",
    views: 9150,
    category: "Context Engineering",
    thumbnail: "/layers.svg",
    description:
      "A practical look at how document order and distractors change retrieval accuracy.",
  },
  {
    title: "Testing a coding agent on real pull requests",
    speaker: "Asha Rao",
    event: "Developer Tools Live",
    duration: "17:26",
    views: 7642,
    category: "AI Coding Engineering",
    thumbnail: "/grid.svg",
    description:
      "Turn historical code reviews into a repeatable evaluation suite for automated edits.",
  },
  {
    title: "Graph retrieval beyond keyword search",
    speaker: "Leo Park",
    event: "Search Lab",
    duration: "31:50",
    views: 5280,
    category: "RAG & GraphRAG",
    thumbnail: "/graph.svg",
    description:
      "Follow relationships between documents to answer questions that span several sources.",
  },
  {
    title: "Serving language models on a single GPU",
    speaker: "Elena Costa",
    event: "Inference Days",
    duration: "42:12",
    views: 4108,
    category: "AI Infrastructure",
    thumbnail: "/wave.svg",
    description:
      "Measure how batching and quantization affect memory use and response time.",
  },
];
