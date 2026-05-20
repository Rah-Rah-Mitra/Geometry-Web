import type { Metadata } from "next";
import Link from "next/link";

import { ProgressSummary } from "@/components/progress-summary";
import { getCatalog, getTracks } from "@/lib/data";

export const metadata: Metadata = {
  title: "Start",
  description: "Resume bookmarked, started, and completed Geometry courses.",
};

export default function StartPage() {
  const catalog = getCatalog();
  const tracks = getTracks();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <section>
          <h1 className="text-3xl font-semibold text-ink">Start</h1>
          <p className="mt-3 text-base leading-7 text-muted">
            Resume local course activity and move between the atlas tracks.
          </p>

          <div className="mt-6 grid gap-3">
            {tracks.map((track) => (
              <Link
                key={track.slug}
                href={`/tracks/${track.slug}`}
                className="rounded-lg border border-line bg-surface p-4 shadow-sm transition hover:border-accent/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-semibold text-ink">{track.title}</h2>
                  <span className="rounded-md bg-soft px-2 py-1 text-xs font-semibold text-muted">
                    {track.courseCount} courses
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{track.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <ProgressSummary courses={catalog.courses} />
      </div>
    </div>
  );
}
