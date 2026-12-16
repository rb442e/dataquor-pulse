import Link from "next/link";
import { AppHeader } from "../app-header";
import { experts } from "../../../../packages/expert-videos";

export default function ExpertsDirectory() {
  return (
    <>
      <AppHeader inExperts />
      <main className="wrap experts-page">
        <div className="intro flex items-end justify-between">
          <div>
            <h1>Experts</h1>
            <p className="subtitle">
              Browse verified, playable talks from leading AI practitioners.
            </p>
          </div>
          <span className="count">{experts.length} experts</span>
        </div>
        <div className="expert-grid">
          {experts.map((expert) => (
            <article className="expert-card" key={expert.id}>
              <h2>
                <Link href={`/experts/${expert.id}`}>{expert.name}</Link>
              </h2>
              <p>{expert.expertise}</p>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
