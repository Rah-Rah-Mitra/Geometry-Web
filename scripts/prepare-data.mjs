import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { buildRoadmapData } from "./roadmap-data.mjs";

const root = process.cwd();
const manifestPath = path.join(root, "data", "course-manifest.json");
const generatedRoot = path.join(root, "src", "data", "generated");
const generatedCoursesRoot = path.join(generatedRoot, "courses");

if (!existsSync(manifestPath)) {
  throw new Error(`Missing manifest snapshot at ${manifestPath}`);
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const repository = manifest.repository ?? {
  owner: "Rah-Rah-Mitra",
  name: "Geometry",
  branch: "main",
  source_url: "https://github.com/Rah-Rah-Mitra/Geometry",
};

mkdirSync(generatedCoursesRoot, { recursive: true });
for (const file of readdirSync(generatedCoursesRoot)) {
  if (file.endsWith(".json")) {
    rmSync(path.join(generatedCoursesRoot, file));
  }
}

const titleFromDir = (value) =>
  value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of")
    .replace(/\bIn\b/g, "in");

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const runtimeTitle = (value) =>
  value
    .split(/[_-]/g)
    .map((part) => (part.length <= 2 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1)))
    .join(" ");

const difficultyLabel = (value) =>
  value
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");

const notebookKindLabel = (kind) => {
  const labels = {
    "book-index": "Book index",
    "unit-index": "Unit index",
    lesson: "Lessons",
    appendix: "Appendices",
    artifact: "Artifacts",
  };

  return labels[kind] ?? difficultyLabel(kind);
};

const truncate = (value, length = 220) => {
  if (!value) return "";
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= length) return normalized;
  return `${normalized.slice(0, length - 1).trim()}...`;
};

const encodePath = (notebookPath) => notebookPath.split("/").map(encodeURIComponent).join("/");

const notebookDownloadUrl = (notebookPath) =>
  `https://raw.githubusercontent.com/${repository.owner}/${repository.name}/${repository.branch}/${encodePath(notebookPath)}`;

const normalizeLinks = (links = {}) => ({
  colab: links.colab ?? null,
  github: links.github ?? null,
  download: links.download ?? null,
  jupyterlite: links.jupyterlite ?? null,
  binder: links.binder ?? null,
});

const uniqueSorted = (values) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));

const writeJson = (filePath, value) => {
  const json = `${JSON.stringify(value, null, 2)}\n`.replace(/\n/g, "\r\n");
  writeFileSync(filePath, json);
};

const courses = manifest.courses.map((course) => {
  const slug = slugify(course.course_dir);
  const track = course.track ?? "unassigned";
  const runtimeProfile = course.runtime_profile ?? "classic";
  const links = normalizeLinks(course.links);
  const notebooks = course.notebooks ?? [];

  return {
    slug,
    courseDir: course.course_dir,
    title: course.title ?? titleFromDir(course.course_dir),
    description: course.description ?? "",
    descriptionPreview: truncate(course.description),
    track,
    trackTitle: manifest.tracks?.[track]?.title ?? difficultyLabel(track),
    difficulty: course.difficulty ?? "varies",
    difficultyLabel: difficultyLabel(course.difficulty ?? "varies"),
    runtimeProfile,
    runtimeTitle: runtimeTitle(runtimeProfile),
    runtimeDescription: manifest.runtime_profiles?.[runtimeProfile]?.description ?? "",
    runtimeRequirements: manifest.runtime_profiles?.[runtimeProfile]?.requirements ?? null,
    estimatedHours: course.estimated_hours ?? null,
    tags: uniqueSorted(course.tags ?? []),
    notebookCount: course.notebook_count ?? notebooks.length,
    links,
    availability: {
      colab: Boolean(links.colab),
      github: Boolean(links.github),
      download: Boolean(links.download),
      jupyterlite: Boolean(links.jupyterlite),
      binder: Boolean(links.binder),
    },
    firstNotebookPath: notebooks[0]?.path ?? null,
  };
});

const slugs = new Set();
for (const course of courses) {
  if (slugs.has(course.slug)) {
    throw new Error(`Duplicate course slug: ${course.slug}`);
  }
  slugs.add(course.slug);
}

const trackRecords = Object.entries(manifest.tracks ?? {}).map(([slug, track]) => {
  const trackCourses = courses.filter((course) => course.track === slug);

  return {
    slug,
    title: track.title,
    description: track.description,
    courseCount: trackCourses.length,
    notebookCount: trackCourses.reduce((total, course) => total + course.notebookCount, 0),
    runtimeProfiles: uniqueSorted(trackCourses.map((course) => course.runtimeProfile)),
    difficulties: uniqueSorted(trackCourses.map((course) => course.difficulty)),
    tags: uniqueSorted(trackCourses.flatMap((course) => course.tags)),
  };
});

const runtimeRecords = Object.entries(manifest.runtime_profiles ?? {}).map(([slug, runtime]) => ({
  slug,
  title: runtimeTitle(slug),
  description: runtime.description,
  requirements: runtime.requirements,
  jupyterliteDefault: Boolean(runtime.jupyterlite_default),
  packages: runtime.packages ?? [],
  courseCount: courses.filter((course) => course.runtimeProfile === slug).length,
}));

const generatedAt = [
  "manifest",
  manifest.schema_version ?? 1,
  manifest.summary?.course_count ?? courses.length,
  manifest.summary?.notebook_count ?? courses.reduce((total, course) => total + course.notebookCount, 0),
  repository.owner,
  repository.name,
  repository.branch,
].join(":");

const toCatalogCourse = (course) => ({
  slug: course.slug,
  courseDir: course.courseDir,
  title: course.title,
  descriptionPreview: course.descriptionPreview,
  track: course.track,
  trackTitle: course.trackTitle,
  difficulty: course.difficulty,
  difficultyLabel: course.difficultyLabel,
  runtimeProfile: course.runtimeProfile,
  runtimeTitle: course.runtimeTitle,
  estimatedHours: course.estimatedHours,
  tags: course.tags,
  notebookCount: course.notebookCount,
  links: course.links,
  availability: course.availability,
});

const catalogCourses = courses.map(toCatalogCourse).sort((a, b) => a.title.localeCompare(b.title));

const catalog = {
  schemaVersion: 1,
  generatedAt,
  repository,
  sourceManifest: "data/course-manifest.json",
  summary: manifest.summary ?? {
    course_count: courses.length,
    notebook_count: courses.reduce((total, course) => total + course.notebookCount, 0),
  },
  tracks: trackRecords,
  runtimeProfiles: runtimeRecords,
  filters: {
    tracks: trackRecords.map(({ slug, title, courseCount }) => ({ slug, title, courseCount })),
    difficulties: uniqueSorted(courses.map((course) => course.difficulty)).map((slug) => ({
      slug,
      title: difficultyLabel(slug),
      courseCount: courses.filter((course) => course.difficulty === slug).length,
    })),
    runtimeProfiles: runtimeRecords.map(({ slug, title, courseCount }) => ({ slug, title, courseCount })),
    tags: uniqueSorted(courses.flatMap((course) => course.tags)).map((slug) => ({
      slug,
      title: difficultyLabel(slug),
      courseCount: courses.filter((course) => course.tags.includes(slug)).length,
    })),
  },
  courses: catalogCourses,
};

writeJson(path.join(generatedRoot, "catalog.json"), catalog);
writeJson(path.join(generatedRoot, "tracks.json"), trackRecords);
writeJson(path.join(generatedRoot, "runtime-profiles.json"), runtimeRecords);

const { roadmap, mindmap } = buildRoadmapData({
  manifest,
  courses,
  trackRecords,
  runtimeRecords,
  repository,
  generatedAt,
  notebookDownloadUrl,
});

writeJson(path.join(generatedRoot, "roadmap.json"), roadmap);
writeJson(path.join(generatedRoot, "mindmap.json"), mindmap);

for (const course of courses) {
  const relatedCourses = courses
    .filter((candidate) => candidate.track === course.track && candidate.slug !== course.slug)
    .sort((a, b) => b.notebookCount - a.notebookCount || a.title.localeCompare(b.title))
    .slice(0, 4)
    .map(toCatalogCourse);

  const sourceCourse = manifest.courses.find((candidate) => candidate.course_dir === course.courseDir);
  const notebooks = (sourceCourse?.notebooks ?? []).map((notebook) => ({
    title: notebook.title ?? path.basename(notebook.path, ".ipynb"),
    kind: notebook.kind ?? "lesson",
    kindLabel: notebookKindLabel(notebook.kind ?? "lesson"),
    path: notebook.path,
    colabUrl: notebook.colab_url ?? null,
    githubUrl: notebook.github_url ?? null,
    downloadUrl: notebookDownloadUrl(notebook.path),
  }));

  const groupMap = new Map();
  for (const notebook of notebooks) {
    const group = groupMap.get(notebook.kind) ?? {
      kind: notebook.kind,
      title: notebook.kindLabel,
      notebooks: [],
    };
    group.notebooks.push(notebook);
    groupMap.set(notebook.kind, group);
  }

  const detail = {
    ...course,
    notebooks,
    notebookGroups: [...groupMap.values()],
    relatedCourses,
  };

  writeJson(path.join(generatedCoursesRoot, `${course.slug}.json`), detail);
}

console.log(
  `Prepared ${courses.length} courses, ${catalog.summary.notebook_count} notebooks, ${trackRecords.length} tracks.`,
);
