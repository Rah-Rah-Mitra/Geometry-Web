import type { Metadata } from "next";

import { CoursesExplorer } from "@/components/courses-explorer";
import { getCatalog } from "@/lib/data";

export const metadata: Metadata = {
  title: "Courses",
  description: "Search and filter the Geometry course catalog.",
};

export default function CoursesPage() {
  const catalog = getCatalog();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-7 max-w-3xl">
        <h1 className="text-3xl font-semibold text-ink">Courses</h1>
        <p className="mt-3 text-base leading-7 text-muted">
          Search by title, track, runtime, difficulty, launch availability, and tags.
        </p>
      </div>
      <CoursesExplorer catalog={catalog} />
    </div>
  );
}
