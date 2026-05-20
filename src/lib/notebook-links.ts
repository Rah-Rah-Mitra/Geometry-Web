import type { CatalogData } from "@/types/data";

export function encodeNotebookPath(notebookPath: string) {
  return notebookPath.split("/").map(encodeURIComponent).join("/");
}

export function githubNotebookUrl(repository: CatalogData["repository"], notebookPath: string) {
  return `https://github.com/${repository.owner}/${repository.name}/blob/${repository.branch}/${encodeNotebookPath(notebookPath)}`;
}

export function colabNotebookUrl(repository: CatalogData["repository"], notebookPath: string) {
  return `https://colab.research.google.com/github/${repository.owner}/${repository.name}/blob/${repository.branch}/${encodeNotebookPath(notebookPath)}`;
}

export function downloadNotebookUrl(repository: CatalogData["repository"], notebookPath: string) {
  return `https://raw.githubusercontent.com/${repository.owner}/${repository.name}/${repository.branch}/${encodeNotebookPath(notebookPath)}`;
}

export function chapterHref(courseSlug: string, notebookPath: string) {
  return `/courses/${courseSlug}?chapter=${encodeURIComponent(notebookPath)}`;
}
