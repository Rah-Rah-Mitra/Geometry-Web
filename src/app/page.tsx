import { ArrowRight, BookOpen, Compass, Layers3, Search } from "lucide-react";
import Link from "next/link";

import { getCatalog } from "@/lib/data";
import { formatCount, numberFormatter } from "@/lib/format";

export default function Home() {
  const catalog = getCatalog();
  const featuredTracks = catalog.tracks;
  const runtimeProfiles = catalog.runtimeProfiles.filter((runtime) => runtime.courseCount > 0);

  return (
    <div>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">Geometry Atlas</h1>
            <p className="mt-4 text-lg leading-8 text-muted">
              A static portal for {numberFormatter.format(catalog.summary.course_count)} visualization-first courses
              and {numberFormatter.format(catalog.summary.notebook_count)} notebooks, organized for fast launch into
              the committed Geometry repository.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-strong"
              >
                <Search size={17} strokeWidth={2} />
                Browse courses
              </Link>
              <Link
                href="/start"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
              >
                <BookOpen size={17} strokeWidth={2} />
                Start dashboard
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-background p-4">
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <Metric label="Courses" value={numberFormatter.format(catalog.summary.course_count)} />
              <Metric label="Notebooks" value={numberFormatter.format(catalog.summary.notebook_count)} />
              <Metric label="Tracks" value={numberFormatter.format(catalog.tracks.length)} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Tracks</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Five course tracks with static pages and filtered entry points.</p>
          </div>
          <Link href="/courses" className="hidden items-center gap-2 text-sm font-semibold text-accent sm:inline-flex">
            All courses
            <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-5">
          {featuredTracks.map((track) => (
            <Link
              key={track.slug}
              href={`/tracks/${track.slug}`}
              className="rounded-lg border border-line bg-surface p-4 shadow-sm transition hover:border-accent/50 hover:shadow-md"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-accent">
                <Compass size={16} strokeWidth={2} />
                {formatCount(track.courseCount, "course")}
              </div>
              <h3 className="mt-3 text-base font-semibold leading-6 text-ink">{track.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{track.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Layers3 size={19} strokeWidth={2} className="text-accent" />
            <h2 className="text-2xl font-semibold text-ink">Runtime profiles</h2>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {runtimeProfiles.map((runtime) => (
              <div key={runtime.slug} className="rounded-lg border border-line bg-background p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-ink">{runtime.title}</h3>
                  <span className="rounded-md bg-soft px-2 py-1 text-xs font-semibold text-muted">
                    {formatCount(runtime.courseCount, "course")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{runtime.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-surface p-4">
      <div className="text-3xl font-semibold text-ink">{value}</div>
      <div className="mt-1 text-sm font-medium text-muted">{label}</div>
    </div>
  );
}
