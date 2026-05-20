import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CourseCard } from "@/components/course-card";
import { CourseProgressActions } from "@/components/progress-actions";
import { getCoursesByTrack, getTrackBySlug, getTracks } from "@/lib/data";
import { formatCount } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTracks().map((track) => ({ slug: track.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const track = getTrackBySlug(slug);

  if (!track) {
    return { title: "Track" };
  }

  return {
    title: track.title,
    description: track.description,
  };
}

export default async function TrackPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const track = getTrackBySlug(slug);

  if (!track) notFound();

  const courses = getCoursesByTrack(slug);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-lg border border-line bg-surface p-5 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <h1 className="text-3xl font-semibold leading-tight text-ink">{track.title}</h1>
            <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{track.description}</p>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            <TrackMetric label="Courses" value={track.courseCount} />
            <TrackMetric label="Notebooks" value={track.notebookCount} />
            <TrackMetric label="Runtimes" value={track.runtimeProfiles.length} />
            <TrackMetric label="Tags" value={track.tags.length} />
          </dl>
        </div>
      </section>

      <div className="mt-7 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-ink">{formatCount(courses.length, "course")}</h2>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <CourseCard
            key={course.slug}
            course={course}
            actionSlot={<CourseProgressActions slug={course.slug} compact />}
          />
        ))}
      </div>
    </div>
  );
}

function TrackMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-line bg-background p-3">
      <dt className="text-xs font-semibold uppercase tracking-normal text-muted">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold text-ink">{value}</dd>
    </div>
  );
}
