import { Search } from "lucide-react";

export function SearchBar({
  query,
  view,
  category,
}: {
  query?: string;
  view?: string;
  category?: string;
}) {
  return (
    <form className="search-bar" action="/" method="get" role="search">
      {view && <input type="hidden" name="view" value={view} />}
      {category && <input type="hidden" name="category" value={category} />}
      <input
        type="search"
        name="q"
        aria-label="Search talks"
        placeholder="Search talks"
        defaultValue={query}
      />
      <button type="submit" aria-label="Search">
        <Search aria-hidden size={21} />
      </button>
    </form>
  );
}
