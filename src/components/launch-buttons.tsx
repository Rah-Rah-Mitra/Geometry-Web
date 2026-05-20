import { Box, Download, ExternalLink, GitBranch, MonitorUp, PlayCircle } from "lucide-react";

import { classNames } from "@/lib/format";
import type { CourseLinks, RuntimeLinkKey } from "@/types/data";

const actions: Array<{
  key: RuntimeLinkKey;
  label: string;
  compactLabel: string;
  icon: typeof PlayCircle;
  primary?: boolean;
}> = [
  { key: "colab", label: "Open in Colab", compactLabel: "Colab", icon: PlayCircle, primary: true },
  { key: "github", label: "View on GitHub", compactLabel: "GitHub", icon: GitBranch },
  { key: "download", label: "Download notebook", compactLabel: "Download", icon: Download },
  { key: "jupyterlite", label: "Open in JupyterLite", compactLabel: "JupyterLite", icon: MonitorUp },
  { key: "binder", label: "Open in Binder", compactLabel: "Binder", icon: Box },
];

interface LaunchButtonsProps {
  links: CourseLinks;
  compact?: boolean;
  className?: string;
}

export function LaunchButtons({ links, compact = false, className }: LaunchButtonsProps) {
  const availableActions = actions.filter((action) => links[action.key]);

  if (availableActions.length === 0) {
    return null;
  }

  return (
    <div className={classNames("flex flex-wrap gap-2", className)}>
      {availableActions.map((action) => {
        const Icon = action.icon;
        const label = compact ? action.compactLabel : action.label;

        return (
          <a
            key={action.key}
            href={links[action.key] ?? undefined}
            target="_blank"
            rel="noopener noreferrer"
            className={classNames(
              "inline-flex h-10 items-center gap-2 rounded-md border px-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              action.primary
                ? "border-accent bg-accent text-white hover:bg-accent-strong"
                : "border-line bg-surface text-ink hover:border-accent hover:text-accent",
            )}
          >
            <Icon size={16} strokeWidth={2.1} />
            {label}
            {!compact && action.key !== "download" ? <ExternalLink size={14} strokeWidth={2} /> : null}
          </a>
        );
      })}
    </div>
  );
}
