import type { Metadata } from "next";
import { BookOpenText, GitBranch, GitPullRequest, RefreshCw } from "lucide-react";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Contribution notes for the Geometry Atlas portal and manifest snapshot.",
};

const steps = [
  {
    title: "Update the course manifest",
    body: "Regenerate and commit the Geometry manifest in the notebook repository before syncing the portal snapshot.",
    icon: RefreshCw,
  },
  {
    title: "Sync the portal data",
    body: "Run npm run data:sync from Geometry-Web when the local Geometry checkout is available beside this repo.",
    icon: BookOpenText,
  },
  {
    title: "Use feature branches",
    body: "Keep main as the Vercel production branch and use codex/* or feature branches for preview deployments.",
    icon: GitBranch,
  },
  {
    title: "Open a focused PR",
    body: "Include the manifest snapshot, generated catalog data, and any portal UI changes in the same review.",
    icon: GitPullRequest,
  },
];

export default function ContributePage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold text-ink">Contribute</h1>
        <p className="mt-3 text-base leading-7 text-muted">
          The portal consumes a committed manifest snapshot and does not clone or build the full notebook atlas.
        </p>
      </div>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <section key={step.title} className="rounded-lg border border-line bg-surface p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-md border border-line bg-soft text-accent">
                  <Icon size={17} strokeWidth={2} />
                </span>
                <h2 className="font-semibold text-ink">{step.title}</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{step.body}</p>
            </section>
          );
        })}
      </div>

      <section className="mt-8 rounded-lg border border-line bg-surface p-5 shadow-sm">
        <h2 className="font-semibold text-ink">Portal commands</h2>
        <div className="mt-4 grid gap-3 text-sm text-muted md:grid-cols-2">
          <code className="rounded-md bg-background px-3 py-2">npm run data:sync</code>
          <code className="rounded-md bg-background px-3 py-2">npm run data:prepare</code>
          <code className="rounded-md bg-background px-3 py-2">npm run build</code>
          <code className="rounded-md bg-background px-3 py-2">npm run verify:links</code>
        </div>
      </section>
    </div>
  );
}
