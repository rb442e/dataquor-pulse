import Link from "next/link";
import { collectionHref } from "./search";

export function TopicChips({
  topics,
  samples,
  query,
  category,
}: {
  topics: string[];
  samples: boolean;
  query?: string;
  category?: string;
}) {
  return (
    <nav className="topic-chips" aria-label="Filter by topic">
      <Link
        href={collectionHref({ samples, query })}
        aria-current={!category ? "page" : undefined}
      >
        All
      </Link>
      {topics.map((topic) => (
        <Link
          key={topic}
          href={collectionHref({ samples, query, category: topic })}
          aria-current={category === topic ? "page" : undefined}
        >
          {topic}
        </Link>
      ))}
    </nav>
  );
}
