import Link from "next/link";
import { collectionHref } from "./search";

export function TopicChips({
  topics,
  samples,
  expertId,
  query,
  category,
}: {
  topics: string[];
  samples: boolean;
  expertId?: string;
  query?: string;
  category?: string;
}) {
  return (
    <nav className="topic-chips" aria-label="Filter by topic">
      <Link
        href={collectionHref({ samples, expertId, query })}
        aria-current={!category ? "page" : undefined}
      >
        All
      </Link>
      {topics.map((topic) => (
        <Link
          key={topic}
          href={collectionHref({ samples, expertId, query, category: topic })}
          aria-current={category === topic ? "page" : undefined}
        >
          {topic}
        </Link>
      ))}
    </nav>
  );
}
