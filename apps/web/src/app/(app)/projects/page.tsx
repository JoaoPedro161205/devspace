"use client";

import { useMemo, useState } from "react";
import { GitFork, Plus, Star } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { projects, users } from "@/lib/mock-data";
import { cn, formatCompactNumber } from "@/lib/utils";

const languages = ["All", "Go", "TypeScript", "Python", "Rust"] as const;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof languages)[number]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.language === filter)),
    [filter]
  );

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Projects</h1>
            <p className="text-sm text-muted-foreground">Open source work from the DevSpace community.</p>
          </div>
          <Button>
            <Plus className="size-4" />
            New project
          </Button>
        </div>

        <div className="mb-6 flex gap-1 overflow-x-auto rounded-lg border border-border bg-surface-1 p-1 w-fit no-scrollbar">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setFilter(lang)}
              className={cn(
                "shrink-0 rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
                filter === lang ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {lang}
            </button>
          ))}
        </div>

        <StaggerList>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filtered.map((project, i) => {
              const owner = users[(i % (users.length - 1)) + 1];
              return (
                <StaggerItem key={project.id}>
                  <Card className="flex flex-col gap-3 p-4 transition-colors hover:bg-surface-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Avatar src={owner.avatarUrl} name={owner.name} size={24} />
                        <span className="font-mono text-sm font-semibold text-foreground">
                          {owner.username}/{project.name}
                        </span>
                      </div>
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
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="size-2.5 rounded-full" style={{ backgroundColor: project.languageColor }} />
                        {project.language}
                      </span>
                      <span className="text-xs text-muted-foreground">Updated {project.updatedAt}</span>
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerList>
      </div>
    </PageTransition>
  );
}
