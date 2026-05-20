import { BookOpen, Clock3, GraduationCap, Layers3 } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { formatCount } from "@/lib/format";
import type { CourseSummary } from "@/types/data";

import { RuntimeBadges } from "./runtime-badges";

interface CourseCardProps {
  course: CourseSummary;
  actionSlot?: ReactNode;
  compact?: boolean;
}

export function CourseCard({ course, actionSlot, compact = false }: CourseCardProps) {
  const visibleTags = compact ? course.tags.slice(0, 3) : course.tags.slice(0, 5);
  const hiddenTags = course.tags.length - visibleTags.length;

  return (
    <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-4 shadow-sm transition hover:border-accent/50 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/tracks/${course.track}`}
          className="text-xs font-semibold uppercase tracking-normal text-accent transition hover:text-accent-strong"
        >
          {course.trackTitle}
        </Link>
        <span className="shrink-0 rounded-md bg-soft px-2 py-1 text-xs font-semibold text-muted">
          {course.runtimeTitle}
        </span>
      </div>

      <h2 className="mt-3 text-lg font-semibold leading-6 text-ink">
        <Link className="transition hover:text-accent" href={`/courses/${course.slug}`}>
          {course.title}
        </Link>
      </h2>

      {!compact ? (
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{course.descriptionPreview}</p>
      ) : null}

      <dl className="mt-4 grid grid-cols-1 gap-2 text-sm text-muted sm:grid-cols-2">
        <div className="flex items-center gap-2">
          <GraduationCap size={15} strokeWidth={2} />
          <dt className="sr-only">Difficulty</dt>
          <dd>{course.difficultyLabel}</dd>
        </div>
        <div className="flex items-center gap-2">
          <BookOpen size={15} strokeWidth={2} />
          <dt className="sr-only">Notebook count</dt>
          <dd>{formatCount(course.notebookCount, "notebook")}</dd>
        </div>
        {course.estimatedHours ? (
          <div className="flex items-center gap-2">
            <Clock3 size={15} strokeWidth={2} />
            <dt className="sr-only">Estimated hours</dt>
            <dd>{formatCount(course.estimatedHours, "hour")}</dd>
          </div>
        ) : null}
        <div className="flex items-center gap-2">
          <Layers3 size={15} strokeWidth={2} />
          <dt className="sr-only">Runtime profile</dt>
          <dd>{course.runtimeTitle}</dd>
        </div>
      </dl>

      <div className="mt-4">
        <RuntimeBadges availability={course.availability} />
      </div>

      {course.tags.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span key={tag} className="rounded-md bg-soft px-2 py-1 text-xs font-medium text-muted">
              {tag}
            </span>
          ))}
          {hiddenTags > 0 ? (
            <span className="rounded-md bg-soft px-2 py-1 text-xs font-medium text-muted">+{hiddenTags}</span>
          ) : null}
        </div>
      ) : null}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex h-9 items-center rounded-md border border-line bg-surface px-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
        >
          Details
        </Link>
        {actionSlot}
      </div>
    </article>
  );
}
