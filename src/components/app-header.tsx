import { BookOpen, Compass, GitPullRequest, Map, Network, PlayCircle } from "lucide-react";
import Link from "next/link";

const navItems = [
  { href: "/start", label: "Start", icon: PlayCircle },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/roadmap", label: "Roadmap", icon: Network },
  { href: "/runtime", label: "Runtime", icon: Compass },
  { href: "/contribute", label: "Contribute", icon: GitPullRequest },
];

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3 text-ink">
          <span className="grid size-9 place-items-center rounded-md border border-line bg-surface text-accent shadow-sm">
            <Map size={18} strokeWidth={2.2} />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-4">Geometry Atlas</span>
            <span className="block text-xs leading-4 text-muted">Visualization-first notebooks</span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1 text-sm font-medium text-muted">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-9 items-center gap-2 rounded-md px-3 transition hover:bg-soft hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon size={16} strokeWidth={2} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
