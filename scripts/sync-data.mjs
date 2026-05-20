import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const source =
  process.env.GEOMETRY_MANIFEST_SOURCE ?? path.resolve(root, "..", "Geometry", "course-manifest.json");
const destination = path.join(root, "data", "course-manifest.json");

if (!existsSync(source)) {
  throw new Error(
    `Cannot find course manifest at ${source}. Set GEOMETRY_MANIFEST_SOURCE to an explicit manifest path.`,
  );
}

mkdirSync(path.dirname(destination), { recursive: true });
copyFileSync(source, destination);

console.log(`Synced Geometry manifest snapshot from ${source} to ${destination}`);
