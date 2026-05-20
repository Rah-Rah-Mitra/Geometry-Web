import type { Metadata } from "next";
import { Box, CheckCircle2, Download, GitBranch, MonitorUp, PlayCircle } from "lucide-react";

import { getCatalog, getRuntimeProfiles } from "@/lib/data";
import { compactList, formatCount } from "@/lib/format";

export const metadata: Metadata = {
  title: "Runtime",
  description: "Runtime profiles and launch targets for Geometry notebooks.",
};

export default function RuntimePage() {
  const catalog = getCatalog();
  const runtimes = getRuntimeProfiles();
  const jupyterLiteCourses = catalog.courses.filter((course) => course.availability.jupyterlite).length;
  const binderCourses = catalog.courses.filter((course) => course.availability.binder).length;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-ink">Runtime</h1>
        <p className="mt-3 text-base leading-7 text-muted">
          Course launch buttons are generated from manifest links. Binder is not synthesized by the portal.
        </p>
      </div>

      <section className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <RuntimeMetric icon={PlayCircle} label="Colab" value={formatCount(catalog.courses.length, "course")} />
        <RuntimeMetric icon={GitBranch} label="GitHub" value={formatCount(catalog.courses.length, "course")} />
        <RuntimeMetric icon={Download} label="Download" value={formatCount(catalog.courses.length, "course")} />
        <RuntimeMetric icon={MonitorUp} label="JupyterLite" value={formatCount(jupyterLiteCourses, "course")} />
        <RuntimeMetric icon={Box} label="Binder" value={formatCount(binderCourses, "course")} />
      </section>

      <section className="mt-8 overflow-hidden rounded-lg border border-line bg-surface shadow-sm">
        <div className="grid grid-cols-[1fr_110px] border-b border-line bg-soft px-4 py-3 text-xs font-semibold uppercase tracking-normal text-muted md:grid-cols-[1fr_140px_180px_1fr]">
          <span>Profile</span>
          <span>Courses</span>
          <span className="hidden md:block">Requirements</span>
          <span className="hidden md:block">Packages</span>
        </div>
        {runtimes.map((runtime) => (
          <div
            key={runtime.slug}
            className="grid grid-cols-[1fr_110px] gap-3 border-b border-line px-4 py-4 last:border-b-0 md:grid-cols-[1fr_140px_180px_1fr]"
          >
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-ink">{runtime.title}</h2>
                {runtime.jupyterliteDefault ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-soft px-2 py-1 text-xs font-semibold text-accent">
                    <CheckCircle2 size={12} strokeWidth={2} />
                    Lite default
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{runtime.description}</p>
            </div>
            <div className="text-sm font-semibold text-ink">{runtime.courseCount}</div>
            <div className="hidden text-sm text-muted md:block">{runtime.requirements}</div>
            <div className="hidden text-sm leading-6 text-muted md:block">{compactList(runtime.packages, 5) || "Root stack"}</div>
          </div>
        ))}
      </section>
    </div>
  );
}

function RuntimeMetric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof PlayCircle;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-muted">
        <Icon size={16} strokeWidth={2} />
        {label}
      </div>
      <div className="mt-2 text-lg font-semibold text-ink">{value}</div>
    </div>
  );
}
