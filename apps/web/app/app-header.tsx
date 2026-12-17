import { cookies } from "next/headers";
import Link from "next/link";
import { House, Radar, UsersRound } from "lucide-react";
import { SearchBar } from "./search-bar";
import { ThemePicker } from "./theme-picker";

export async function AppHeader({
  query,
  view,
  category,
  expertId,
  inExperts = false,
}: {
  query?: string;
  view?: string;
  category?: string;
  expertId?: string;
  inExperts?: boolean;
}) {
  const theme = (await cookies()).get("theme")?.value;

  return (
    <>
      <header>
        <div className="wrap header-inner">
          <Link
            href="/"
            className="brand flex items-center"
            aria-label="Dataquor AI Radar home"
          >
            <Radar aria-hidden size={29} strokeWidth={2.2} />
            Dataquor <span>AI Radar</span>
          </Link>
          <SearchBar
            query={query}
            view={view}
            category={category}
            action={expertId ? `/experts/${expertId}` : undefined}
          />
          <div className="header-actions">
            <ThemePicker
              initial={theme === "Light" || theme === "Dark" ? theme : "System"}
            />
          </div>
        </div>
      </header>
      <nav className="app-navigation" aria-label="Primary">
        <Link href="/" aria-current={!inExperts ? "page" : undefined}>
          <House aria-hidden size={20} />
          <span>Today</span>
        </Link>
        <Link href="/experts" aria-current={inExperts ? "page" : undefined}>
          <UsersRound aria-hidden size={20} />
          <span>Experts</span>
        </Link>
      </nav>
    </>
  );
}
