"use client";

import { Bookmark, CheckCircle2, PlayCircle } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

import { formatCount } from "@/lib/format";
import { type CourseProgress, useProgressStore } from "@/lib/progress";
import type { CourseSummary } from "@/types/data";

interface ProgressSummaryProps {
  courses: CourseSummary[];
  showLists?: boolean;
}

export function ProgressSummary({ courses, showLists = true }: ProgressSummaryProps) {
  const { store, counts } = useProgressStore();

  const savedCourses = useMemo(() => {
    const bySlug = new Map(courses.map((course) => [course.slug, course]));
    return Object.entries(store.courses)
      .map(([slug, progress]) => ({ course: bySlug.get(slug), progress }))
      .filter((entry): entry is { course: CourseSummary; progress: CourseProgress } => Boolean(entry.course))
      .sort((a, b) => (b.progress.updatedAt ?? "").localeCompare(a.progress.updatedAt ?? ""));
  }, [courses, store]);

  const completedPercent = courses.length > 0 ? Math.round((counts.completed / courses.length) * 100) : 0;
  const bookmarked = savedCourses.filter((entry) => entry.progress.bookmarked).slice(0, 5);
  const active = savedCourses.filter((entry) => entry.progress.status === "started").slice(0, 5);
  const completed = savedCourses.filter((entry) => entry.progress.status === "completed").slice(0, 5);

  return (
    <section className="rounded-lg border border-line bg-surface p-4 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-3">
        <ProgressStat icon={Bookmark} label="Bookmarked" value={counts.bookmarked} />
        <ProgressStat icon={PlayCircle} label="Started" value={counts.started} />
        <ProgressStat icon={CheckCircle2} label="Completed" value={counts.completed} />
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs font-semibold text-muted">
          <span>{completedPercent}% complete</span>
          <span>{formatCount(courses.length, "course")}</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-soft">
          <div
            className="h-2 rounded-full bg-accent"
            style={{ width: `${completedPercent}%` }}
            aria-hidden="true"
          />
        </div>
      </div>

      {showLists ? (
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <CourseMiniList title="Continue" entries={active} />
          <CourseMiniList title="Bookmarks" entries={bookmarked} />
          <CourseMiniList title="Completed" entries={completed} />
        </div>
      ) : null}
    </section>
  );
}

function ProgressStat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Bookmark;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-md border border-line bg-background p-3">
      <div className="flex items-center gap-2 text-sm font-semibold text-muted">
        <Icon size={16} strokeWidth={2} />
        {label}
      </div>
      <div className="mt-2 text-2xl font-semibold text-ink">{value}</div>
    </div>
  );
}

function CourseMiniList({
  title,
  entries,
}: {
  title: string;
  entries: Array<{ course: CourseSummary }>;
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      {entries.length > 0 ? (
        <ul className="mt-2 space-y-2">
          {entries.map(({ course }) => (
            <li key={course.slug}>
              <Link className="text-sm text-muted transition hover:text-accent" href={`/courses/${course.slug}`}>
                {course.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-muted">No courses yet.</p>
      )}
    </div>
  );
}
