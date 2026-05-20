"use client";

import { Filter, Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState, useTransition } from "react";

import { classNames, formatCount } from "@/lib/format";
import type { CatalogData } from "@/types/data";

import { CourseCard } from "./course-card";
import { CourseProgressActions } from "./progress-actions";
import { ProgressSummary } from "./progress-summary";

interface CoursesExplorerProps {
  catalog: CatalogData;
}

export function CoursesExplorer({ catalog }: CoursesExplorerProps) {
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [runtime, setRuntime] = useState("all");
  const [needsColab, setNeedsColab] = useState(false);
  const [needsJupyterLite, setNeedsJupyterLite] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);

  const filteredCourses = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();
    const tagSet = new Set(selectedTags);

    return catalog.courses.filter((course) => {
      if (track !== "all" && course.track !== track) return false;
      if (difficulty !== "all" && course.difficulty !== difficulty) return false;
      if (runtime !== "all" && course.runtimeProfile !== runtime) return false;
      if (needsColab && !course.availability.colab) return false;
      if (needsJupyterLite && !course.availability.jupyterlite) return false;
      if (selectedTags.length > 0 && !course.tags.some((tag) => tagSet.has(tag))) return false;

      if (!normalizedQuery) return true;

      const haystack = [
        course.title,
        course.descriptionPreview,
        course.trackTitle,
        course.difficultyLabel,
        course.runtimeTitle,
        ...course.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [
    catalog.courses,
    deferredQuery,
    difficulty,
    needsColab,
    needsJupyterLite,
    runtime,
    selectedTags,
    track,
  ]);

  const toggleTag = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((value) => value !== tag) : [...current, tag],
    );
  };

  const clearFilters = () => {
    setQuery("");
    setTrack("all");
    setDifficulty("all");
    setRuntime("all");
    setNeedsColab(false);
    setNeedsJupyterLite(false);
    setSelectedTags([]);
  };

  const hasFilters =
    query ||
    track !== "all" ||
    difficulty !== "all" ||
    runtime !== "all" ||
    needsColab ||
    needsJupyterLite ||
    selectedTags.length > 0;

  return (
    <div className="space-y-6">
      <ProgressSummary courses={catalog.courses} showLists={false} />

      <section className="rounded-lg border border-line bg-surface p-4 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search courses</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                size={17}
                strokeWidth={2}
              />
              <input
                value={query}
                onChange={(event) => {
                  const value = event.target.value;
                  startTransition(() => setQuery(value));
                }}
                placeholder="Search titles, tracks, runtimes, and tags"
                className="h-11 w-full rounded-md border border-line bg-background pl-10 pr-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>

            <div className="grid w-full grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center lg:w-auto">
              <Filter size={17} strokeWidth={2} className="text-muted" />
              <Select label="Track" value={track} onChange={setTrack} options={catalog.filters.tracks} />
              <Select
                label="Difficulty"
                value={difficulty}
                onChange={setDifficulty}
                options={catalog.filters.difficulties}
              />
              <Select label="Runtime" value={runtime} onChange={setRuntime} options={catalog.filters.runtimeProfiles} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Checkbox label="Colab" checked={needsColab} onChange={setNeedsColab} />
            <Checkbox label="JupyterLite" checked={needsJupyterLite} onChange={setNeedsJupyterLite} />
            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-3 text-sm font-semibold text-muted transition hover:border-accent hover:text-accent"
              >
                <X size={15} strokeWidth={2} />
                Clear
              </button>
            ) : null}
          </div>

          <div className="flex max-h-32 flex-wrap gap-1.5 overflow-auto rounded-md border border-line bg-background p-2">
            {catalog.filters.tags.map((tag) => {
              const selected = selectedTags.includes(tag.slug);

              return (
                <button
                  key={tag.slug}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleTag(tag.slug)}
                  className={classNames(
                    "h-8 rounded-md px-2.5 text-xs font-semibold transition",
                    selected ? "bg-accent text-white" : "bg-surface text-muted hover:text-accent",
                  )}
                >
                  {tag.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-muted">
          {formatCount(filteredCourses.length, "course")} across {formatCount(catalog.summary.notebook_count, "notebook")}
        </p>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.slug}
              course={course}
              actionSlot={<CourseProgressActions slug={course.slug} compact />}
            />
          ))}
        </div>
      ) : (
        <section className="rounded-lg border border-line bg-surface p-8 text-center shadow-sm">
          <h2 className="text-lg font-semibold text-ink">No courses match these filters</h2>
          <p className="mt-2 text-sm text-muted">Try a wider track, runtime, or tag selection.</p>
        </section>
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ slug: string; title: string; courseCount: number }>;
}) {
  return (
    <label className="flex min-w-0 items-center gap-2 text-sm text-muted sm:w-auto">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full min-w-0 rounded-md border border-line bg-background px-2 text-sm font-medium text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20 sm:w-52"
      >
        <option value="all">{label}</option>
        {options.map((option) => (
          <option key={option.slug} value={option.slug}>
            {option.title} ({option.courseCount})
          </option>
        ))}
      </select>
    </label>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-background px-3 text-sm font-semibold text-muted">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-4 accent-[var(--accent)]"
      />
      {label}
    </label>
  );
}
