import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookOpen, Clock3, GraduationCap, Layers3 } from "lucide-react";
import { Suspense } from "react";

import { CourseChapterHighlighter } from "@/components/course-chapter-highlighter";
import { CourseCard } from "@/components/course-card";
import { LaunchButtons } from "@/components/launch-buttons";
import { CourseProgressActions } from "@/components/progress-actions";
import { RuntimeBadges } from "@/components/runtime-badges";
import { getCourseDetail, getCourseSlugs } from "@/lib/data";
import { formatCount } from "@/lib/format";
import type { NotebookSummary } from "@/types/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCourseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseDetail(slug);

  if (!course) {
    return { title: "Course" };
  }

  return {
    title: course.title,
    description: course.descriptionPreview,
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourseDetail(slug);

  if (!course) notFound();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={null}>
        <CourseChapterHighlighter />
      </Suspense>

      <section className="rounded-lg border border-line bg-surface p-5 shadow-sm">
        <div className="grid gap-7 lg:grid-cols-[1fr_360px]">
          <div>
            <Link
              href={`/tracks/${course.track}`}
              className="text-sm font-semibold text-accent transition hover:text-accent-strong"
            >
              {course.trackTitle}
            </Link>
            <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink">{course.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted">{course.description}</p>
            <div className="mt-5">
              <RuntimeBadges availability={course.availability} />
            </div>
          </div>

          <div className="rounded-lg border border-line bg-background p-4">
            <LaunchButtons links={course.links} />
            <div className="mt-4 border-t border-line pt-4">
              <CourseProgressActions slug={course.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetadataTile icon={GraduationCap} label="Difficulty" value={course.difficultyLabel} />
        <MetadataTile icon={Layers3} label="Runtime" value={course.runtimeTitle} />
        <MetadataTile icon={BookOpen} label="Notebooks" value={formatCount(course.notebookCount, "notebook")} />
        <MetadataTile
          icon={Clock3}
          label="Estimated"
          value={course.estimatedHours ? formatCount(course.estimatedHours, "hour") : "Open pace"}
        />
      </section>

      {course.tags.length > 0 ? (
        <section className="mt-6 flex flex-wrap gap-2">
          {course.tags.map((tag) => (
            <span key={tag} className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
              {tag}
            </span>
          ))}
        </section>
      ) : null}

      <section className="mt-9">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold text-ink">Notebooks</h2>
          <span className="text-sm font-semibold text-muted">{formatCount(course.notebooks.length, "notebook")}</span>
        </div>

        <div className="mt-4 space-y-4">
          {course.notebookGroups.map((group) => (
            <section key={group.kind} className="content-visibility-auto rounded-lg border border-line bg-surface shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-line bg-soft px-4 py-3">
                <h3 className="font-semibold text-ink">{group.title}</h3>
                <span className="text-sm font-semibold text-muted">{group.notebooks.length}</span>
              </div>
              <div className="divide-y divide-line">
                {group.notebooks.map((notebook) => (
                  <NotebookRow key={notebook.path} notebook={notebook} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {course.relatedCourses.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-ink">Related courses</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {course.relatedCourses.map((related) => (
              <CourseCard key={related.slug} course={related} compact />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function MetadataTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof GraduationCap;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-muted">
        <Icon size={16} strokeWidth={2} />
        {label}
      </div>
      <div className="mt-2 font-semibold text-ink">{value}</div>
    </div>
  );
}

function NotebookRow({ notebook }: { notebook: NotebookSummary }) {
  return (
    <div
      data-notebook-path={notebook.path}
      className="grid scroll-mt-28 gap-3 px-4 py-3 transition md:grid-cols-[1fr_auto] md:items-center"
    >
      <div className="min-w-0">
        <h4 className="truncate text-sm font-semibold text-ink">{notebook.title}</h4>
        <p className="mt-1 truncate font-mono text-xs text-muted">{notebook.path}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {notebook.colabUrl ? <NotebookLink href={notebook.colabUrl} label="Colab" /> : null}
        {notebook.githubUrl ? <NotebookLink href={notebook.githubUrl} label="GitHub" /> : null}
        <NotebookLink href={notebook.downloadUrl} label="Download" />
      </div>
    </div>
  );
}

function NotebookLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-8 items-center rounded-md border border-line bg-background px-2.5 text-xs font-semibold text-muted transition hover:border-accent hover:text-accent"
    >
      {label}
    </a>
  );
}
