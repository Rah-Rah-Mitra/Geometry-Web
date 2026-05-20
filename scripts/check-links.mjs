import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const generatedRoot = path.join(root, "src", "data", "generated");
const catalog = JSON.parse(readFileSync(path.join(generatedRoot, "catalog.json"), "utf8"));
const mindmap = JSON.parse(readFileSync(path.join(generatedRoot, "mindmap.json"), "utf8"));
const coursesRoot = path.join(generatedRoot, "courses");
const failures = [];

const encodePath = (notebookPath) => notebookPath.split("/").map(encodeURIComponent).join("/");

const githubNotebookUrl = (notebookPath) =>
  `https://github.com/${catalog.repository.owner}/${catalog.repository.name}/blob/${catalog.repository.branch}/${encodePath(notebookPath)}`;

const colabNotebookUrl = (notebookPath) =>
  `https://colab.research.google.com/github/${catalog.repository.owner}/${catalog.repository.name}/blob/${catalog.repository.branch}/${encodePath(notebookPath)}`;

const downloadNotebookUrl = (notebookPath) =>
  `https://raw.githubusercontent.com/${catalog.repository.owner}/${catalog.repository.name}/${catalog.repository.branch}/${encodePath(notebookPath)}`;

const assertUrl = (value, label) => {
  if (!value) return;

  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) {
      failures.push(`${label}: unsupported protocol ${url.protocol}`);
    }
    if (value.includes(" ")) {
      failures.push(`${label}: URL contains a literal space`);
    }
  } catch {
    failures.push(`${label}: invalid URL ${value}`);
  }
};

for (const course of catalog.courses) {
  for (const [key, value] of Object.entries(course.links)) {
    assertUrl(value, `${course.slug}.${key}`);
  }
}

for (const file of readdirSync(coursesRoot)) {
  if (!file.endsWith(".json")) continue;
  const detail = JSON.parse(readFileSync(path.join(coursesRoot, file), "utf8"));

  for (const notebook of detail.notebooks) {
    assertUrl(notebook.colabUrl, `${detail.slug}.${notebook.path}.colab`);
    assertUrl(notebook.githubUrl, `${detail.slug}.${notebook.path}.github`);
    assertUrl(notebook.downloadUrl, `${detail.slug}.${notebook.path}.download`);
  }
}

for (const node of mindmap.nodes) {
  if (!node.availability) continue;
  const launchPath = node.lessonPath ?? node.path;
  if (!launchPath) {
    failures.push(`${node.id}: launch availability is missing a notebook path`);
    continue;
  }
  if (node.availability.colab) {
    assertUrl(colabNotebookUrl(launchPath), `${node.id}.colab`);
  }
  if (node.availability.github) {
    assertUrl(githubNotebookUrl(launchPath), `${node.id}.github`);
  }
  if (node.availability.download) {
    assertUrl(downloadNotebookUrl(launchPath), `${node.id}.download`);
  }
  assertUrl(node.availability.jupyterlite, `${node.id}.jupyterlite`);
  assertUrl(node.availability.binder, `${node.id}.binder`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Verified launch URLs for ${catalog.courses.length} courses and ${mindmap.summary.chapterCount} roadmap chapters.`);
