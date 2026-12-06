import { GitFork, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Project } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/utils";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {projects.map((project) => (
        <Card key={project.id} className="flex flex-col gap-3 p-4 transition-colors hover:bg-surface-2">
          <div className="flex items-start justify-between gap-2">
            <span className="font-mono text-sm font-semibold text-foreground">{project.name}</span>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star className="size-3.5" /> {formatCompactNumber(project.stars)}
              </span>
              <span className="flex items-center gap-1">
                <GitFork className="size-3.5" /> {formatCompactNumber(project.forks)}
              </span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: project.languageColor }} />
            {project.language}
          </span>
        </Card>
      ))}
    </div>
  );
}
