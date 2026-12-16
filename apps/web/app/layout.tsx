import type { ReactNode } from "react";
import "@fontsource-variable/inter/index.css";
import "./reader.css";

export const metadata = { title: "Today | Dataquor AI Radar" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
