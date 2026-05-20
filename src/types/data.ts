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
