export type RuntimeLinkKey = "colab" | "github" | "download" | "jupyterlite" | "binder";

export type CourseLinks = Record<RuntimeLinkKey, string | null>;

export type CourseAvailability = Record<RuntimeLinkKey, boolean>;

export interface CourseSummary {
  slug: string;
  courseDir: string;
  title: string;
  descriptionPreview: string;
  track: string;
  trackTitle: string;
  difficulty: string;
  difficultyLabel: string;
  runtimeProfile: string;
  runtimeTitle: string;
  estimatedHours: number | null;
  tags: string[];
  notebookCount: number;
  links: CourseLinks;
  availability: CourseAvailability;
}

export interface TrackSummary {
  slug: string;
  title: string;
  description: string;
  courseCount: number;
  notebookCount: number;
  runtimeProfiles: string[];
  difficulties: string[];
  tags: string[];
}

export interface RuntimeProfile {
  slug: string;
  title: string;
  description: string;
  requirements: string;
  jupyterliteDefault: boolean;
  packages: string[];
  courseCount: number;
}

export interface CatalogFilterOption {
  slug: string;
  title: string;
  courseCount: number;
}

export interface CatalogData {
  schemaVersion: number;
  generatedAt: string;
  repository: {
    owner: string;
    name: string;
    branch: string;
    source_url: string;
  };
  sourceManifest: string;
  summary: {
    course_count: number;
    notebook_count: number;
    runtime_profile_counts?: Record<string, number>;
    track_counts?: Record<string, number>;
  };
  tracks: TrackSummary[];
  runtimeProfiles: RuntimeProfile[];
  filters: {
    tracks: CatalogFilterOption[];
    difficulties: CatalogFilterOption[];
    runtimeProfiles: CatalogFilterOption[];
    tags: CatalogFilterOption[];
  };
  courses: CourseSummary[];
}

export interface NotebookSummary {
  title: string;
  kind: string;
  kindLabel: string;
  path: string;
  colabUrl: string | null;
  githubUrl: string | null;
  downloadUrl: string;
}

export interface NotebookGroup {
  kind: string;
  title: string;
  notebooks: NotebookSummary[];
}

export interface CourseDetail extends CourseSummary {
  description: string;
  runtimeDescription: string;
  runtimeRequirements: string | null;
  firstNotebookPath: string | null;
  notebooks: NotebookSummary[];
  notebookGroups: NotebookGroup[];
  relatedCourses: CourseSummary[];
}

export interface RoadmapOption {
  slug: string;
  title: string;
}

export interface RoadmapFamily extends RoadmapOption {
  description: string;
  order: number;
  color: string;
}

export interface RoadmapConcept {
  slug: string;
  title: string;
  familySlug: string;
  familyTitle: string;
  level: string;
  summary: string;
  goals: string[];
  prerequisites: string[];
  unlocks: string[];
  modes: string[];
  backgrounds: string[];
  userIntents: string[];
  matchCount: number;
  sampleNodeIds: string[];
}

export interface RoadmapEdge {
  id: string;
  source: string;
  target: string;
  type: string;
}

export interface RoadmapData {
  schemaVersion: number;
  generatedAt: string;
  repository: CatalogData["repository"];
  summary: {
    familyCount: number;
    conceptCount: number;
    chapterCount: number;
    matchCount: number;
  };
  levels: RoadmapOption[];
  goals: RoadmapOption[];
  modes: RoadmapOption[];
  backgrounds: RoadmapOption[];
  runtimeProfiles: RoadmapOption[];
  families: RoadmapFamily[];
  concepts: RoadmapConcept[];
  edges: RoadmapEdge[];
}

export type MindmapNodeType = "atlas" | "track" | "course" | "part" | "unit";

export interface MindmapAvailability {
  colab: boolean;
  github: boolean;
  download: boolean;
  jupyterlite: string | null;
  binder: string | null;
}

export interface MindmapNode {
  id: string;
  type: MindmapNodeType;
  title: string;
  subtitle?: string;
  track?: string;
  trackTitle?: string;
  courseSlug?: string;
  courseTitle?: string;
  difficulty?: string;
  difficultyLabel?: string;
  runtimeProfile?: string;
  runtimeTitle?: string;
  path?: string;
  lessonPath?: string;
  unitKind?: string;
  conceptSlugs?: string[];
  familySlugs?: string[];
  primaryConceptSlug?: string | null;
  primaryFamilySlug?: string | null;
  level?: string;
  color?: string | null;
  availability?: MindmapAvailability;
  links?: CourseLinks & { course?: string };
  x: number;
  y: number;
  depth: number;
  order?: number;
  count?: number;
}

export interface MindmapEdge {
  id: string;
  source: string;
  target: string;
  type: string;
}

export interface MindmapData {
  schemaVersion: number;
  generatedAt: string;
  repository: CatalogData["repository"];
  summary: {
    nodeCount: number;
    edgeCount: number;
    trackCount: number;
    courseCount: number;
    chapterCount: number;
  };
  nodes: MindmapNode[];
  edges: MindmapEdge[];
}
