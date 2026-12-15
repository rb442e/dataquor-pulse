import { CalendarDays, Eye, Layers } from "lucide-react";
import { today, type Talk } from "../../../packages/edition";

function Selection({ talk }: { talk: Talk }) {
  return (
    <article>
      <div className="copy">
        <div className="category">{talk.category}</div>
        <h2>{talk.title}</h2>
        <p>{talk.description}</p>
      </div>
      <div className="details flex items-center flex-wrap">
        <strong>{talk.speaker}</strong>
        <span>{talk.event}</span>
        {talk.views !== null && (
          <span className="views inline-flex items-center">
            <Eye size={14} aria-hidden />
            {talk.views.toLocaleString("en-US")} views
          </span>
        )}
      </div>
      <div className="cover relative">
        {talk.thumbnail && (
          <img src={talk.thumbnail} width="384" height="216" alt="" />
        )}
        <span>{talk.duration}</span>
      </div>
    </article>
  );
}

export default async function Today() {
  const origin = process.env.RADAR_API ?? "http://127.0.0.1:4040";
  const response = await fetch(`${origin}/editions/today`, {
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Edition unavailable");
  const { day, talks } = today.parse(await response.json());
  return (
    <main className="wrap">
      <div className="intro flex items-end justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1>Today</h1>
            <span className="sample">Sample edition</span>
          </div>
          <time dateTime={day} className="flex items-center gap-2">
            <CalendarDays size={16} aria-hidden />
            {new Date(day).toLocaleDateString("en-US", {
              timeZone: "UTC",
              dateStyle: "full",
            })}
          </time>
        </div>
        {talks && (
          <span className="count flex items-center gap-2">
            <Layers aria-hidden size={16} />
            {talks.length} {talks.length === 1 ? "video" : "videos"}
          </span>
        )}
      </div>
      {!talks?.length && (
        <section>
          <h2>{talks ? "No selections today" : "Awaiting publication"}</h2>
          <p>
            {talks
              ? "No talks qualified for this edition."
              : "Today's edition hasn't been published yet."}
          </p>
        </section>
      )}
      {talks?.map((talk, i) => (
        <Selection key={i} talk={talk} />
      ))}
    </main>
  );
}
