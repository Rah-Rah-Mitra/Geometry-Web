import type { Metadata } from "next";

import { RoadmapView } from "@/components/roadmap/roadmap-view";
import { getMindmap, getRoadmap } from "@/lib/data";
import { formatCount } from "@/lib/format";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "A chapter-level Geometry Atlas mindmap for self-directed learning.",
};

export default function RoadmapPage() {
  const roadmap = getRoadmap();
  const mindmap = getMindmap();

  return (
    <div className="mx-auto w-full max-w-[1800px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-7 max-w-4xl">
        <h1 className="text-3xl font-semibold text-ink">Roadmap</h1>
        <p className="mt-3 text-base leading-7 text-muted">
          Choose a concept route or inspect the full chapter-level atlas across {formatCount(mindmap.summary.courseCount, "book")} and{" "}
          {formatCount(mindmap.summary.chapterCount, "chapter")}.
        </p>
      </div>
      <RoadmapView roadmap={roadmap} mindmap={mindmap} />
    </div>
  );
}
