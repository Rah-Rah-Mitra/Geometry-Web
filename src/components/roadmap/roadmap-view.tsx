"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Network,
  Search,
  X,
  type LucideIcon,
} from "lucide-react";
import { useDeferredValue, useMemo, useState, useTransition } from "react";
import type { Edge, Node } from "@xyflow/react";

import { CourseProgressActions } from "@/components/progress-actions";
import { selectCourseProgress, useProgressStore } from "@/lib/progress";
import { classNames, formatCount } from "@/lib/format";
import {
  chapterHref,
  colabNotebookUrl,
  downloadNotebookUrl,
  githubNotebookUrl,
} from "@/lib/notebook-links";
import type { MindmapData, MindmapNode, RoadmapConcept, RoadmapData } from "@/types/data";

const RoadmapCanvas = dynamic(() => import("./roadmap-canvas").then((mod) => mod.RoadmapCanvas), {
  ssr: false,
  loading: () => (
    <div className="grid h-[680px] min-h-[520px] place-items-center rounded-lg border border-line bg-background text-sm font-semibold text-muted shadow-sm md:h-[calc(100vh-220px)]">
      Loading map
    </div>
  ),
});

type ViewMode = "roadmap" | "atlas";
type ProgressFilter = "all" | "bookmarked" | "started" | "completed" | "not-started";

interface RoadmapViewProps {
  roadmap: RoadmapData;
  mindmap: MindmapData;
}

const LEVEL_Y: Record<string, number> = {
  beginner: 0,
  intermediate: 230,
  advanced: 460,
  graduate: 690,
  applied: 920,
};

const SELECTED_BORDER = "#087568";
const DEFAULT_BORDER = "#cbd5d1";

export function RoadmapView({ roadmap, mindmap }: RoadmapViewProps) {
  const [view, setView] = useState<ViewMode>("roadmap");
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState("all");
  const [level, setLevel] = useState("all");
  const [goal, setGoal] = useState("all");
  const [mode, setMode] = useState("all");
  const [background, setBackground] = useState("all");
  const [runtime, setRuntime] = useState("all");
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(roadmap.concepts[0]?.slug ?? "atlas:geometry");
  const [, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);
  const progress = useProgressStore();

  const conceptBySlug = useMemo(() => new Map(roadmap.concepts.map((concept) => [concept.slug, concept])), [roadmap]);
  const familyBySlug = useMemo(() => new Map(roadmap.families.map((entry) => [entry.slug, entry])), [roadmap]);
  const nodeById = useMemo(() => new Map(mindmap.nodes.map((node) => [node.id, node])), [mindmap]);
  const courseBySlug = useMemo(
    () =>
      new Map(
        mindmap.nodes
          .filter((node) => node.type === "course" && node.courseSlug)
          .map((node) => [node.courseSlug as string, node] as [string, MindmapNode]),
      ),
    [mindmap],
  );

  const parentByNode = useMemo(() => {
    const parents = new Map<string, string[]>();
    for (const edge of mindmap.edges) {
      if (edge.type !== "contains") continue;
      const current = parents.get(edge.target) ?? [];
      current.push(edge.source);
      parents.set(edge.target, current);
    }
    return parents;
  }, [mindmap.edges]);

  const filteredUnitIds = useMemo(() => {
    const ids = new Set<string>();
    for (const node of mindmap.nodes) {
      if (node.type !== "unit") continue;
      if (unitPassesFilters(node, courseBySlug, conceptBySlug, progress.store, progressFilter, {
        query: deferredQuery,
        family,
        level,
        goal,
        mode,
        background,
        runtime,
      })) {
        ids.add(node.id);
      }
    }
    return ids;
  }, [
    background,
    conceptBySlug,
    courseBySlug,
    deferredQuery,
    family,
    goal,
    level,
    mindmap.nodes,
    mode,
    progress.store,
    progressFilter,
    runtime,
  ]);

  const activeFilters = Boolean(
    deferredQuery.trim() ||
      family !== "all" ||
      level !== "all" ||
      goal !== "all" ||
      mode !== "all" ||
      background !== "all" ||
      runtime !== "all" ||
      progressFilter !== "all",
  );

  const conceptGraph = useMemo(() => {
    const visibleConcepts = roadmap.concepts.filter((concept) => {
      if (family !== "all" && concept.familySlug !== family) return false;
      if (level !== "all" && concept.level !== level) return false;
      if (goal !== "all" && !concept.goals.includes(goal)) return false;
      if (mode !== "all" && !concept.modes.includes(mode)) return false;
      if (background !== "all" && !concept.backgrounds.includes(background)) return false;

      const queryText = normalizeText(deferredQuery);
      const text = normalizeText([
        concept.title,
        concept.summary,
        concept.familyTitle,
        concept.level,
        ...concept.userIntents,
      ].join(" "));
      const hasVisibleChapter = mindmap.nodes.some(
        (node) => node.type === "unit" && node.conceptSlugs?.includes(concept.slug) && filteredUnitIds.has(node.id),
      );
      if (runtime !== "all" || progressFilter !== "all") return hasVisibleChapter;
      return !queryText || text.includes(queryText) || hasVisibleChapter;
    });

    const familyOrder = new Map(
      [...roadmap.families].sort((a, b) => a.order - b.order).map((entry, index) => [entry.slug, index]),
    );
    const offsets = new Map<string, number>();
    const nodes: Node[] = visibleConcepts.map((concept) => {
      const familyRecord = familyBySlug.get(concept.familySlug);
      const key = `${concept.familySlug}:${concept.level}`;
      const offset = offsets.get(key) ?? 0;
      offsets.set(key, offset + 1);
      const x = (familyOrder.get(concept.familySlug) ?? 0) * 340 + offset * 36;
      const y = (LEVEL_Y[concept.level] ?? 230) + offset * 92;
      const selected = concept.slug === selectedId;
      return {
        id: concept.slug,
        type: "default",
        position: { x, y },
        data: {
          label: (
            <NodeLabel
              eyebrow={concept.level}
              title={concept.title}
              detail={formatCount(concept.matchCount, "chapter")}
              tone={familyRecord?.color}
            />
          ),
        },
        style: {
          width: 250,
          borderRadius: 8,
          borderWidth: selected ? 2 : 1,
          borderColor: selected ? SELECTED_BORDER : (familyRecord?.color ?? DEFAULT_BORDER),
          background: "#ffffff",
          boxShadow: selected ? "0 10px 28px rgba(8, 117, 104, 0.14)" : "0 4px 14px rgba(21, 33, 29, 0.06)",
          padding: 0,
        },
      };
    });
    const visibleIds = new Set(nodes.map((node) => node.id));
    const edges: Edge[] = roadmap.edges
      .filter((edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target))
      .map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
      }));
    return { nodes, edges };
  }, [
    background,
    deferredQuery,
    family,
    familyBySlug,
    filteredUnitIds,
    goal,
    level,
    mindmap.nodes,
    mode,
    progressFilter,
    roadmap,
    runtime,
    selectedId,
  ]);

  const atlasGraph = useMemo(() => {
    const visibleIds = new Set<string>();
    if (!activeFilters) {
      for (const node of mindmap.nodes) visibleIds.add(node.id);
    } else {
      for (const id of filteredUnitIds) {
        visibleIds.add(id);
        const queue = [...(parentByNode.get(id) ?? [])];
        while (queue.length > 0) {
          const parent = queue.shift();
          if (!parent || visibleIds.has(parent)) continue;
          visibleIds.add(parent);
          queue.push(...(parentByNode.get(parent) ?? []));
        }
      }
    }

    const nodes: Node[] = mindmap.nodes
      .filter((node) => visibleIds.has(node.id))
      .map((node) => {
        const course = node.courseSlug ? courseBySlug.get(node.courseSlug) : undefined;
        const selected = node.id === selectedId;
        const status = node.courseSlug ? selectCourseProgress(progress.store, node.courseSlug) : {};
        const color = atlasNodeColor(node, familyBySlug);
        return {
          id: node.id,
          type: "default",
          position: { x: node.x, y: node.y },
          data: {
            label: (
              <NodeLabel
                eyebrow={node.type}
                title={node.title}
                detail={atlasNodeDetail(node, course)}
                tone={color}
                completed={status.status === "completed"}
                bookmarked={Boolean(status.bookmarked)}
              />
            ),
          },
          style: {
            width: node.type === "atlas" ? 260 : node.type === "unit" ? 255 : 235,
            borderRadius: 8,
            borderWidth: selected ? 2 : status.status || status.bookmarked ? 1.5 : 1,
            borderColor: selected ? SELECTED_BORDER : status.status === "completed" ? "#15803d" : color,
            background: "#ffffff",
            color: "#15211d",
            boxShadow: selected ? "0 10px 28px rgba(8, 117, 104, 0.14)" : "0 4px 14px rgba(21, 33, 29, 0.05)",
            padding: 0,
          },
        };
      });

    const visibleSet = new Set(nodes.map((node) => node.id));
    const edges: Edge[] = mindmap.edges
      .filter((edge) => visibleSet.has(edge.source) && visibleSet.has(edge.target))
      .map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: edge.type,
      }));
    return { nodes, edges };
  }, [
    activeFilters,
    courseBySlug,
    familyBySlug,
    filteredUnitIds,
    mindmap.edges,
    mindmap.nodes,
    parentByNode,
    progress.store,
    selectedId,
  ]);

  const graph = view === "roadmap" ? conceptGraph : atlasGraph;
  const effectiveSelectedId =
    selectedId && graph.nodes.some((node) => node.id === selectedId) ? selectedId : (graph.nodes[0]?.id ?? null);

  const selectedConcept = effectiveSelectedId ? conceptBySlug.get(effectiveSelectedId) : null;
  const selectedNode = effectiveSelectedId ? nodeById.get(effectiveSelectedId) : null;
  const selectedConceptUnits = useMemo(() => {
    if (!selectedConcept) return [];
    return mindmap.nodes
      .filter((node) => node.type === "unit" && node.conceptSlugs?.includes(selectedConcept.slug))
      .filter((node) => runtime === "all" || courseBySlug.get(node.courseSlug ?? "")?.runtimeProfile === runtime)
      .filter((node) => progressMatches(node.courseSlug ?? "", progress.store, progressFilter))
      .sort((a, b) => {
        const courseA = courseBySlug.get(a.courseSlug ?? "");
        const courseB = courseBySlug.get(b.courseSlug ?? "");
        return (
          (courseA?.title ?? "").localeCompare(courseB?.title ?? "") ||
          (a.order ?? 0) - (b.order ?? 0)
        );
      })
      .slice(0, 18);
  }, [courseBySlug, mindmap.nodes, progress.store, progressFilter, runtime, selectedConcept]);

  const clearFilters = () => {
    setQuery("");
    setFamily("all");
    setLevel("all");
    setGoal("all");
    setMode("all");
    setBackground("all");
    setRuntime("all");
    setProgressFilter("all");
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-3 rounded-lg border border-line bg-surface p-4 shadow-sm md:grid-cols-4">
        <Stat label="Concepts" value={roadmap.summary.conceptCount} />
        <Stat label="Chapters" value={roadmap.summary.chapterCount} />
        <Stat label="Families" value={roadmap.summary.familyCount} />
        <Stat label="Visible nodes" value={graph.nodes.length} />
      </section>

      <div className="grid gap-4 xl:grid-cols-[310px_minmax(0,1fr)_350px]">
        <aside className="rounded-lg border border-line bg-surface p-4 shadow-sm xl:sticky xl:top-24 xl:self-start">
          <div className="grid grid-cols-2 gap-2">
            <ModeButton active={view === "roadmap"} icon={Network} label="Concepts" onClick={() => setView("roadmap")} />
            <ModeButton active={view === "atlas"} icon={GitBranch} label="Atlas" onClick={() => setView("atlas")} />
          </div>

          <label className="relative mt-4 block">
            <span className="sr-only">Search roadmap</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={17} />
            <input
              value={query}
              onChange={(event) => {
                const value = event.target.value;
                startTransition(() => setQuery(value));
              }}
              placeholder="Search concepts, books, chapters"
              className="h-10 w-full rounded-md border border-line bg-background pl-10 pr-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </label>

          <div className="mt-4 grid gap-2">
            <Select label="Family" value={family} onChange={setFamily} options={roadmap.families} />
            <Select label="Level" value={level} onChange={setLevel} options={roadmap.levels} />
            <Select label="Goal" value={goal} onChange={setGoal} options={roadmap.goals} />
            <Select label="Mode" value={mode} onChange={setMode} options={roadmap.modes} />
            <Select label="Background" value={background} onChange={setBackground} options={roadmap.backgrounds} />
            <Select label="Runtime" value={runtime} onChange={setRuntime} options={roadmap.runtimeProfiles} />
            <Select
              label="Progress"
              value={progressFilter}
              onChange={(value) => setProgressFilter(value as ProgressFilter)}
              options={[
                { slug: "bookmarked", title: "Bookmarked" },
                { slug: "started", title: "Started" },
                { slug: "completed", title: "Completed" },
                { slug: "not-started", title: "Not started" },
              ]}
            />
          </div>

          {activeFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex h-9 w-full items-center justify-center gap-2 rounded-md border border-line bg-background px-3 text-sm font-semibold text-muted transition hover:border-accent hover:text-accent"
            >
              <X size={15} strokeWidth={2} />
              Clear filters
            </button>
          ) : null}

          <div className="mt-5 rounded-md border border-line bg-background p-3">
            <div className="text-sm font-semibold text-ink">Your progress</div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <MiniStat label="Saved" value={progress.counts.bookmarked} />
              <MiniStat label="Started" value={progress.counts.started} />
              <MiniStat label="Done" value={progress.counts.completed} />
            </div>
          </div>
        </aside>

        <main>
          <RoadmapCanvas
            nodes={graph.nodes}
            edges={graph.edges}
            selectedId={effectiveSelectedId}
            onSelectNode={setSelectedId}
          />
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
            {roadmap.families.map((entry) => (
              <button
                key={entry.slug}
                type="button"
                onClick={() => setFamily(entry.slug)}
                className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-1 transition hover:border-accent hover:text-accent"
              >
                <span className="size-2 rounded-full" style={{ background: entry.color }} />
                {entry.title}
              </button>
            ))}
          </div>
        </main>

        <aside className="rounded-lg border border-line bg-surface p-4 shadow-sm xl:sticky xl:top-24 xl:self-start">
          {view === "roadmap" && selectedConcept ? (
            <ConceptPanel
              concept={selectedConcept}
              roadmap={roadmap}
              chapterNodes={selectedConceptUnits}
              courseBySlug={courseBySlug}
              repository={mindmap.repository}
              onSelectConcept={setSelectedId}
              onShowAtlas={() => {
                setView("atlas");
                setFamily(selectedConcept.familySlug);
              }}
            />
          ) : selectedNode ? (
            <AtlasPanel
              node={selectedNode}
              course={selectedNode.courseSlug ? courseBySlug.get(selectedNode.courseSlug) : undefined}
              conceptBySlug={conceptBySlug}
              familyBySlug={familyBySlug}
              repository={mindmap.repository}
            />
          ) : (
            <div className="text-sm text-muted">No node is selected.</div>
          )}
        </aside>
      </div>
    </div>
  );
}

function normalizeText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function unitPassesFilters(
  node: MindmapNode,
  courseBySlug: Map<string, MindmapNode>,
  conceptBySlug: Map<string, RoadmapConcept>,
  store: ReturnType<typeof useProgressStore>["store"],
  progressFilter: ProgressFilter,
  filters: {
    query: string;
    family: string;
    level: string;
    goal: string;
    mode: string;
    background: string;
    runtime: string;
  },
) {
  const concepts = (node.conceptSlugs ?? []).map((slug) => conceptBySlug.get(slug)).filter(Boolean) as RoadmapConcept[];
  const course = courseBySlug.get(node.courseSlug ?? "");

  if (filters.family !== "all" && !node.familySlugs?.includes(filters.family)) return false;
  if (filters.level !== "all" && !concepts.some((concept) => concept.level === filters.level)) return false;
  if (filters.goal !== "all" && !concepts.some((concept) => concept.goals.includes(filters.goal))) return false;
  if (filters.mode !== "all" && !concepts.some((concept) => concept.modes.includes(filters.mode))) return false;
  if (filters.background !== "all" && !concepts.some((concept) => concept.backgrounds.includes(filters.background))) {
    return false;
  }
  if (filters.runtime !== "all" && course?.runtimeProfile !== filters.runtime) return false;
  if (!progressMatches(node.courseSlug ?? "", store, progressFilter)) return false;

  const query = normalizeText(filters.query);
  if (!query) return true;

  const text = normalizeText([
    node.title,
    node.path,
    node.unitKind,
    course?.title,
    course?.trackTitle,
    course?.runtimeTitle,
    ...concepts.flatMap((concept) => [concept.title, concept.familyTitle, concept.summary]),
  ].join(" "));
  return text.includes(query);
}

function progressMatches(courseSlug: string, store: ReturnType<typeof useProgressStore>["store"], filter: ProgressFilter) {
  if (filter === "all") return true;
  const progress = selectCourseProgress(store, courseSlug);
  if (filter === "bookmarked") return Boolean(progress.bookmarked);
  if (filter === "not-started") return !progress.status;
  return progress.status === filter;
}

function atlasNodeColor(node: MindmapNode, familyBySlug: Map<string, { color: string }>) {
  if (node.type === "atlas") return "#15211d";
  if (node.type === "track") return "#087568";
  if (node.type === "course") return "#64748b";
  if (node.type === "part") return "#7c3aed";
  const familySlug = node.familySlugs?.[0];
  return familySlug ? (familyBySlug.get(familySlug)?.color ?? "#64748b") : "#64748b";
}

function atlasNodeDetail(node: MindmapNode, course?: MindmapNode) {
  if (node.type === "atlas") return node.subtitle ?? "Course map";
  if (node.type === "track") return node.subtitle ?? "Track";
  if (node.type === "course") return `${node.runtimeTitle ?? "Runtime"} · ${node.difficultyLabel ?? "Open"}`;
  if (node.type === "part") return course?.title ?? "Part";
  return `${course?.title ?? "Course"} · ${node.unitKind ?? "chapter"}`;
}

function NodeLabel({
  eyebrow,
  title,
  detail,
  tone,
  completed,
  bookmarked,
}: {
  eyebrow: string;
  title: string;
  detail?: string;
  tone?: string;
  completed?: boolean;
  bookmarked?: boolean;
}) {
  return (
    <div className="min-w-0 p-2.5 text-left">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-normal text-muted">
        <span className="size-2 rounded-full" style={{ background: tone ?? DEFAULT_BORDER }} />
        <span className="truncate">{eyebrow}</span>
        {bookmarked ? <Bookmark size={10} fill="currentColor" /> : null}
        {completed ? <CheckCircle2 size={10} /> : null}
      </div>
      <div className="mt-1 line-clamp-2 text-xs font-semibold leading-4 text-ink">{title}</div>
      {detail ? <div className="mt-1 truncate text-[11px] leading-4 text-muted">{detail}</div> : null}
    </div>
  );
}

function ConceptPanel({
  concept,
  roadmap,
  chapterNodes,
  courseBySlug,
  repository,
  onSelectConcept,
  onShowAtlas,
}: {
  concept: RoadmapConcept;
  roadmap: RoadmapData;
  chapterNodes: MindmapNode[];
  courseBySlug: Map<string, MindmapNode>;
  repository: RoadmapData["repository"];
  onSelectConcept: (id: string) => void;
  onShowAtlas: () => void;
}) {
  const family = roadmap.families.find((entry) => entry.slug === concept.familySlug);
  const prerequisiteConcepts = concept.prerequisites
    .map((slug) => roadmap.concepts.find((entry) => entry.slug === slug))
    .filter(Boolean) as RoadmapConcept[];
  const unlockConcepts = concept.unlocks
    .map((slug) => roadmap.concepts.find((entry) => entry.slug === slug))
    .filter(Boolean) as RoadmapConcept[];

  return (
    <div>
      <div className="flex items-center gap-2 text-sm font-semibold text-accent">
        <span className="size-2.5 rounded-full" style={{ background: family?.color ?? DEFAULT_BORDER }} />
        {family?.title ?? concept.familyTitle}
      </div>
      <h2 className="mt-3 text-2xl font-semibold leading-tight text-ink">{concept.title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">{concept.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Badge icon={GraduationCap}>{concept.level}</Badge>
        <Badge icon={BookOpen}>{formatCount(concept.matchCount, "chapter")}</Badge>
      </div>

      <button
        type="button"
        onClick={onShowAtlas}
        className="mt-4 inline-flex h-9 items-center gap-2 rounded-md border border-line bg-background px-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
      >
        <GitBranch size={15} />
        Show chapter map
      </button>

      {concept.userIntents.length > 0 ? (
        <section className="mt-5">
          <h3 className="text-sm font-semibold text-ink">Good fit</h3>
          <div className="mt-2 space-y-2">
            {concept.userIntents.map((intent) => (
              <div key={intent} className="rounded-md border border-line bg-background px-3 py-2 text-sm leading-5 text-muted">
                {intent}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {prerequisiteConcepts.length > 0 || unlockConcepts.length > 0 ? (
        <section className="mt-5 grid gap-3">
          <ConceptLinks title="Before this" concepts={prerequisiteConcepts} onSelectConcept={onSelectConcept} />
          <ConceptLinks title="Unlocks" concepts={unlockConcepts} onSelectConcept={onSelectConcept} />
        </section>
      ) : null}

      <section className="mt-5">
        <h3 className="text-sm font-semibold text-ink">Matching chapters</h3>
        <div className="mt-2 max-h-[420px] space-y-2 overflow-auto pr-1">
          {chapterNodes.map((node) => (
            <ChapterLink key={node.id} node={node} course={courseBySlug.get(node.courseSlug ?? "")} repository={repository} />
          ))}
        </div>
      </section>
    </div>
  );
}

function AtlasPanel({
  node,
  course,
  conceptBySlug,
  familyBySlug,
  repository,
}: {
  node: MindmapNode;
  course?: MindmapNode;
  conceptBySlug: Map<string, RoadmapConcept>;
  familyBySlug: Map<string, { title: string; color: string }>;
  repository: RoadmapData["repository"];
}) {
  const courseSlug = node.type === "course" ? node.courseSlug : course?.courseSlug;
  const launchPath = node.lessonPath ?? node.path;
  const concepts = (node.conceptSlugs ?? []).map((slug) => conceptBySlug.get(slug)).filter(Boolean) as RoadmapConcept[];

  return (
    <div>
      <div className="text-sm font-semibold capitalize text-accent">{node.type}</div>
      <h2 className="mt-3 text-2xl font-semibold leading-tight text-ink">{node.title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted">{atlasNodeDetail(node, course)}</p>

      {courseSlug ? (
        <div className="mt-4 rounded-md border border-line bg-background p-3">
          <CourseProgressActions slug={courseSlug} />
        </div>
      ) : null}

      {courseSlug ? (
        <Link
          href={node.path ? chapterHref(courseSlug, node.path) : `/courses/${courseSlug}`}
          className="mt-4 inline-flex h-9 items-center gap-2 rounded-md bg-accent px-3 text-sm font-semibold text-white transition hover:bg-accent-strong"
        >
          <BookOpen size={15} />
          Open course
        </Link>
      ) : null}

      {launchPath && node.availability ? (
        <LaunchList node={node} repository={repository} launchPath={launchPath} />
      ) : null}

      {concepts.length > 0 ? (
        <section className="mt-5">
          <h3 className="text-sm font-semibold text-ink">Concept links</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {concepts.map((concept) => {
              const family = familyBySlug.get(concept.familySlug);
              return (
                <span
                  key={concept.slug}
                  className="inline-flex items-center gap-1 rounded-md border border-line bg-background px-2.5 py-1 text-xs font-semibold text-muted"
                >
                  <span className="size-2 rounded-full" style={{ background: family?.color ?? DEFAULT_BORDER }} />
                  {concept.title}
                </span>
              );
            })}
          </div>
        </section>
      ) : null}

      {node.path ? (
        <p className="mt-5 break-words font-mono text-xs leading-5 text-muted">{node.path}</p>
      ) : null}
    </div>
  );
}

function ChapterLink({
  node,
  course,
  repository,
}: {
  node: MindmapNode;
  course?: MindmapNode;
  repository: RoadmapData["repository"];
}) {
  if (!node.courseSlug || !node.path) return null;
  const launchPath = node.lessonPath ?? node.path;
  return (
    <div className="rounded-md border border-line bg-background p-3">
      <Link href={chapterHref(node.courseSlug, node.path)} className="text-sm font-semibold leading-5 text-ink hover:text-accent">
        {node.title}
      </Link>
      <div className="mt-1 text-xs leading-5 text-muted">{course?.title ?? node.courseSlug}</div>
      <div className="mt-2 flex flex-wrap gap-2">
        <MiniLaunch href={colabNotebookUrl(repository, launchPath)} label="Colab" enabled={Boolean(node.availability?.colab)} />
        <MiniLaunch href={githubNotebookUrl(repository, launchPath)} label="GitHub" enabled={Boolean(node.availability?.github)} />
        <MiniLaunch href={downloadNotebookUrl(repository, launchPath)} label="Download" enabled={Boolean(node.availability?.download)} />
      </div>
    </div>
  );
}

function LaunchList({
  node,
  repository,
  launchPath,
}: {
  node: MindmapNode;
  repository: RoadmapData["repository"];
  launchPath: string;
}) {
  const availability = node.availability;
  if (!availability) return null;

  return (
    <section className="mt-5">
      <h3 className="text-sm font-semibold text-ink">Launch</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        <MiniLaunch href={colabNotebookUrl(repository, launchPath)} label="Colab" enabled={availability.colab} />
        <MiniLaunch href={githubNotebookUrl(repository, launchPath)} label="GitHub" enabled={availability.github} />
        <MiniLaunch href={downloadNotebookUrl(repository, launchPath)} label="Download" enabled={availability.download} />
        {availability.jupyterlite ? <MiniLaunch href={availability.jupyterlite} label="JupyterLite" enabled /> : null}
        {availability.binder ? <MiniLaunch href={availability.binder} label="Binder" enabled /> : null}
      </div>
    </section>
  );
}

function MiniLaunch({ href, label, enabled }: { href: string; label: string; enabled: boolean }) {
  if (!enabled) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 text-xs font-semibold text-muted transition hover:border-accent hover:text-accent"
    >
      {label}
      <ExternalLink size={12} />
    </a>
  );
}

function ConceptLinks({
  title,
  concepts,
  onSelectConcept,
}: {
  title: string;
  concepts: RoadmapConcept[];
  onSelectConcept: (id: string) => void;
}) {
  if (concepts.length === 0) return null;
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <div className="mt-2 flex flex-wrap gap-2">
        {concepts.map((concept) => (
          <button
            key={concept.slug}
            type="button"
            onClick={() => onSelectConcept(concept.slug)}
            className="rounded-md border border-line bg-background px-2.5 py-1 text-xs font-semibold text-muted transition hover:border-accent hover:text-accent"
          >
            {concept.title}
          </button>
        ))}
      </div>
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
  options: Array<{ slug: string; title: string }>;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full rounded-md border border-line bg-background px-2 text-sm font-medium text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
      >
        <option value="all">All</option>
        {options.map((option) => (
          <option key={option.slug} value={option.slug}>
            {option.title}
          </option>
        ))}
      </select>
    </label>
  );
}

function ModeButton({
  active,
  icon: Icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={classNames(
        "inline-flex h-9 items-center justify-center gap-2 rounded-md border px-3 text-sm font-semibold transition",
        active
          ? "border-accent bg-accent text-white"
          : "border-line bg-background text-muted hover:border-accent hover:text-accent",
      )}
    >
      <Icon size={15} />
      {label}
    </button>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-line bg-background p-3">
      <div className="text-2xl font-semibold text-ink">{value.toLocaleString()}</div>
      <div className="mt-1 text-sm font-medium text-muted">{label}</div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md border border-line bg-surface p-2">
      <div className="text-lg font-semibold text-ink">{value}</div>
      <div className="text-[11px] font-medium text-muted">{label}</div>
    </div>
  );
}

function Badge({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-background px-2.5 py-1 text-xs font-semibold text-muted">
      <Icon size={13} />
      {children}
    </span>
  );
}
