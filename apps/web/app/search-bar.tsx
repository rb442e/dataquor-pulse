"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

export function SearchBar({
  query,
  view,
  category,
  action = "/",
}: {
  query?: string;
  view?: string;
  category?: string;
  action?: string;
}) {
  const [value, setValue] = useState(query ?? "");
  useEffect(() => setValue(query ?? ""), [query]);

  return (
    <form className="search-bar" action={action} method="get" role="search">
      {view && <input type="hidden" name="view" value={view} />}
      {category && <input type="hidden" name="category" value={category} />}
      <input
        type="search"
        name="q"
        aria-label="Search talks"
        placeholder="Search talks"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" aria-label="Search">
        <Search aria-hidden size={21} />
      </button>
    </form>
  );
}
