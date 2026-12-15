import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { Radar } from "lucide-react";
import "@fontsource-variable/inter/index.css";
import "./reader.css";
import { ThemePicker } from "./theme-picker";

export const metadata = { title: "Today | Dataquor AI Radar" };

export default async function Layout({ children }: { children: ReactNode }) {
  const theme = (await cookies()).get("theme")?.value;
  return (
    <html lang="en">
      <body>
        <header>
          <div className="wrap flex items-center justify-between">
            <div className="brand flex items-center">
              <Radar aria-hidden size={29} strokeWidth={2.2} />
              Dataquor <span>AI Radar</span>
            </div>
            <ThemePicker
              initial={theme === "Light" || theme === "Dark" ? theme : "System"}
            />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
