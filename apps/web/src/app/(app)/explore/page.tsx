"use client";

import Link from "next/link";
import { useState } from "react";
import { Star, GitFork, TrendingUp, UserPlus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { projects, users } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

const tabs = ["Developers", "Projects", "Tags"] as const;
type Tab = (typeof tabs)[number];

const trendingTags = [
  { tag: "rust", posts: 12400, growth: "+18%" },
  { tag: "nextjs", posts: 9800, growth: "+12%" },
  { tag: "webperf", posts: 6200, growth: "+9%" },
  { tag: "cuda", posts: 4100, growth: "+27%" },
  { tag: "devops", posts: 3600, growth: "+4%" },
  { tag: "gamedev", posts: 2900, growth: "+7%" },
  { tag: "kubernetes", posts: 2450, growth: "+3%" },
  { tag: "typescript", posts: 8700, growth: "+15%" },
];

export default function ExplorePage() {
  const [tab, setTab] = useState<Tab>("Developers");
  const people = users.slice(1);

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Explore</h1>
          <p className="text-sm text-muted-foreground">Discover developers, projects and what&apos;s trending right now.</p>
        </div>

        <div className="mb-6 flex gap-1 rounded-lg border border-border bg-surface-1 p-1 w-fit">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
                tab === t ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Developers" && (
          <StaggerList>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {people.map((user) => (
                <StaggerItem key={user.id}>
                  <Card className="flex flex-col gap-3 p-4">
                    <div className="flex items-start gap-3">
                      <Link href={`/u/${user.username}`}>
                        <Avatar src={user.avatarUrl} name={user.name} size={44} />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link href={`/u/${user.username}`} className="block truncate text-sm font-semibold text-foreground hover:underline">
                          {user.name}
                        </Link>
                        <span className="block truncate text-xs text-muted-foreground">
                          @{user.username} &middot; {formatCompactNumber(user.followers)} followers
                        </span>
                      </div>
                      <Button size="sm" variant="secondary">
                        <UserPlus className="size-3.5" />
                        Follow
                      </Button>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{user.bio}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {user.stack.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </div>
          </StaggerList>
        )}

        {tab === "Projects" && (
          <StaggerList>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <StaggerItem key={project.id}>
                  <Card className="flex flex-col gap-3 p-4">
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
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <span className="size-2.5 rounded-full" style={{ backgroundColor: project.languageColor }} />
                        {project.language}
                      </span>
                      <span className="text-xs text-muted-foreground">Updated {project.updatedAt}</span>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </div>
          </StaggerList>
        )}

        {tab === "Tags" && (
          <StaggerList>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {trendingTags.map((item) => (
                <StaggerItem key={item.tag}>
                  <Card className="flex items-center justify-between gap-3 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                        <TrendingUp className="size-4" />
                      </div>
                      <div>
                        <span className="block text-sm font-semibold text-foreground">#{item.tag}</span>
                        <span className="block text-xs text-muted-foreground">{formatCompactNumber(item.posts)} posts</span>
                      </div>
                    </div>
                    <Badge variant="success">{item.growth}</Badge>
                  </Card>
                </StaggerItem>
              ))}
            </div>
          </StaggerList>
        )}
      </div>
    </PageTransition>
  );
}
