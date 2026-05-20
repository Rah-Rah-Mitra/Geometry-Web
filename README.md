# Geometry Web

Vercel-ready static portal for the Geometry course atlas. The app consumes the committed
`data/course-manifest.json` snapshot and prepares smaller static JSON files for catalog search,
track pages, course detail pages, and the chapter-level roadmap.

## Pages

- `/` atlas overview
- `/start` local progress and bookmarks
- `/courses` searchable, filterable course catalog
- `/courses/[slug]` static course detail pages
- `/roadmap` interactive concept roadmap and full chapter-level atlas mindmap
- `/tracks/[slug]` static track pages
- `/runtime` runtime profile and launch target reference
- `/contribute` portal contribution notes

## Data Flow

The full Geometry notebook repo is not cloned or built by Vercel. The portal keeps a snapshot at
`data/course-manifest.json`, then runs:

```bash
npm run data:prepare
```

This generates:

- `src/data/generated/catalog.json` for client search and filtering
- `src/data/generated/courses/*.json` for per-course static pages
- `src/data/generated/roadmap.json` for the concept-level learning roadmap
- `src/data/generated/mindmap.json` for the chapter-level atlas graph
- `src/data/generated/tracks.json`
- `src/data/generated/runtime-profiles.json`

To refresh the snapshot from a sibling local checkout at `../Geometry`:

```bash
npm run data:sync
npm run data:prepare
```

Or set `GEOMETRY_MANIFEST_SOURCE` to an explicit manifest path.

## Development

```bash
npm ci
npm run dev
```

Useful checks:

```bash
npm run build
npm run lint
npm run typecheck
npm run verify:links
```

## Vercel Settings

- Framework: Next.js
- Root directory: repo root of `Geometry-Web`
- Build command: `npm run build`
- Output directory: `out`
- Install command: `npm ci`
- Production branch: `main`

The app uses `output: "export"` in `next.config.ts`, so `next build` emits static files into
`out`. Images are configured as unoptimized for static export compatibility.

## Runtime Links

Course launch buttons are generated from manifest links:

- Open in Colab
- View on GitHub
- Download notebook
- Open in JupyterLite when the manifest supplies a JupyterLite URL
- Open in Binder only if a future manifest entry supplies a Binder URL

The portal does not synthesize Binder links.
