"use client";

import { CheckCircle2, Circle, PlayCircle, Star } from "lucide-react";

import { classNames } from "@/lib/format";
import { selectCourseProgress, useProgressStore } from "@/lib/progress";

interface CourseProgressActionsProps {
  slug: string;
  compact?: boolean;
}

export function CourseProgressActions({ slug, compact = false }: CourseProgressActionsProps) {
  const { store, setBookmarked, setStatus } = useProgressStore();
  const progress = selectCourseProgress(store, slug);
  const bookmarked = Boolean(progress.bookmarked);

  const buttonBase =
    "inline-flex h-9 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const active = "border-accent bg-accent text-white";
  const inactive = "border-line bg-surface text-muted hover:border-accent hover:text-accent";

  return (
    <div className={classNames("flex flex-wrap gap-1.5", compact && "justify-end")}>
      <button
        type="button"
        aria-pressed={bookmarked}
        title={bookmarked ? "Remove bookmark" : "Bookmark course"}
        onClick={() => setBookmarked(slug, !bookmarked)}
        className={classNames(buttonBase, bookmarked ? active : inactive)}
      >
        <Star size={14} fill={bookmarked ? "currentColor" : "none"} strokeWidth={2} />
        {!compact ? "Bookmark" : null}
      </button>
      <button
        type="button"
        aria-pressed={!progress.status}
        onClick={() => setStatus(slug, undefined)}
        className={classNames(buttonBase, !progress.status ? active : inactive)}
      >
        <Circle size={14} strokeWidth={2} />
        {!compact ? "Not started" : null}
      </button>
      <button
        type="button"
        aria-pressed={progress.status === "started"}
        onClick={() => setStatus(slug, "started")}
        className={classNames(buttonBase, progress.status === "started" ? active : inactive)}
      >
        <PlayCircle size={14} strokeWidth={2} />
        {!compact ? "Started" : null}
      </button>
      <button
        type="button"
        aria-pressed={progress.status === "completed"}
        onClick={() => setStatus(slug, "completed")}
        className={classNames(buttonBase, progress.status === "completed" ? active : inactive)}
      >
        <CheckCircle2 size={14} strokeWidth={2} />
        {!compact ? "Completed" : null}
      </button>
    </div>
  );
}
