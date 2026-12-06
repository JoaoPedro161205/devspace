"use client";

import Image from "next/image";
import { useState } from "react";
import { Circle, Plus, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { communities } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/utils";

export default function CommunitiesPage() {
  const [joined, setJoined] = useState<Record<string, boolean>>({});

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Communities</h1>
            <p className="text-sm text-muted-foreground">Find your people, by stack, interest, or vibe.</p>
          </div>
          <Button>
            <Plus className="size-4" />
            Create community
          </Button>
        </div>

        <StaggerList>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {communities.map((community) => {
              const isJoined = Boolean(joined[community.id]);
              return (
                <StaggerItem key={community.id}>
                  <Card className="flex flex-col gap-3 p-4">
                    <div className="flex items-start gap-3">
                      <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-surface-3">
                        <Image src={community.iconUrl} alt="" fill unoptimized className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-semibold text-foreground">{community.name}</h3>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="size-3.5" />
                            {formatCompactNumber(community.members)} members
                          </span>
                          <span className="flex items-center gap-1 text-emerald-400">
                            <Circle className="size-2 fill-current" />
                            {formatCompactNumber(community.online)} online
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">{community.description}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {community.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      size="sm"
                      variant={isJoined ? "secondary" : "default"}
                      className="mt-1 w-fit"
                      onClick={() => setJoined((prev) => ({ ...prev, [community.id]: !prev[community.id] }))}
                    >
                      {isJoined ? "Joined" : "Join community"}
                    </Button>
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
