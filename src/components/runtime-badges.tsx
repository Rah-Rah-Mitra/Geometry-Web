import { Box, Download, GitBranch, MonitorUp, PlayCircle } from "lucide-react";

import type { CourseAvailability } from "@/types/data";

const runtimeBadges = [
  { key: "colab", label: "Colab", icon: PlayCircle },
  { key: "github", label: "GitHub", icon: GitBranch },
  { key: "download", label: "Download", icon: Download },
  { key: "jupyterlite", label: "JupyterLite", icon: MonitorUp },
  { key: "binder", label: "Binder", icon: Box },
] as const;

interface RuntimeBadgesProps {
  availability: CourseAvailability;
}

export function RuntimeBadges({ availability }: RuntimeBadgesProps) {
  const availableBadges = runtimeBadges.filter((badge) => availability[badge.key]);

  if (availableBadges.length === 0) {
    return <span className="text-xs font-medium text-muted">Runtime pending</span>;
  }

  return (
    <div className="flex flex-wrap gap-1.5" aria-label="Available runtimes">
      {availableBadges.map((badge) => {
        const Icon = badge.icon;

        return (
          <span
            key={badge.key}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-surface px-2 text-xs font-medium text-ink"
          >
            <Icon size={13} strokeWidth={2} />
            {badge.label}
          </span>
        );
      })}
    </div>
  );
}
