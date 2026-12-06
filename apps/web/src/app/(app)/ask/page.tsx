"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ChevronUp, Eye, MessageSquare, Plus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { questions as mockQuestions } from "@/lib/mock-data";
import { cn, formatCompactNumber, formatRelativeTime } from "@/lib/utils";

const filters = ["Newest", "Unanswered", "Most voted"] as const;

export default function AskPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Newest");

  const questions = [...mockQuestions].sort((a, b) => {
    if (filter === "Most voted") return b.votes - a.votes;
    if (filter === "Unanswered") return Number(a.answered) - Number(b.answered);
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Ask</h1>
            <p className="text-sm text-muted-foreground">Real questions, real answers, from developers who ship.</p>
          </div>
          <Button>
            <Plus className="size-4" />
            Ask a question
          </Button>
        </div>

        <div className="mb-5 flex gap-1 rounded-lg border border-border bg-surface-1 p-1 w-fit">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
                filter === f ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <StaggerList>
          {questions.map((q) => (
            <StaggerItem key={q.id}>
              <Card className="flex gap-4 p-4">
                <div className="flex w-12 shrink-0 flex-col items-center gap-1 text-muted-foreground">
                  <button className="flex size-8 items-center justify-center rounded-md hover:bg-surface-2 hover:text-accent">
                    <ChevronUp className="size-5" />
                  </button>
                  <span className="text-sm font-semibold text-foreground">{q.votes}</span>
                  <span className="text-[10px]">votes</span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link href="#" className="text-sm font-semibold leading-snug text-foreground hover:text-accent">
                      {q.title}
                    </Link>
                    {q.answered && <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />}
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{q.body}</p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {q.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MessageSquare className="size-3.5" />
                      {q.answers} answers
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="size-3.5" />
                      {formatCompactNumber(q.views)} views
                    </span>
                    <span className="ml-auto flex items-center gap-1.5">
                      <Avatar src={q.author.avatarUrl} name={q.author.name} size={18} />
                      {q.author.name} &middot; {formatRelativeTime(q.createdAt)}
                    </span>
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
    </PageTransition>
  );
}
