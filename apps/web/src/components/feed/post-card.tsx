"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Bookmark, MessageCircle, MoreHorizontal, Repeat2, Share, SmilePlus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Post } from "@/lib/mock-data";
import { cn, formatCompactNumber, formatRelativeTime } from "@/lib/utils";

export function PostCard({ post }: { post: Post }) {
  const [bookmarked, setBookmarked] = useState(Boolean(post.bookmarked));
  const [reactions, setReactions] = useState(post.reactions);
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);

  function toggleReaction(emoji: string) {
    setReactions((prev) =>
      prev.map((r) => {
        if (r.emoji !== emoji) return r;
        const active = selectedReaction === emoji;
        return { ...r, count: r.count + (active ? -1 : 1) };
      })
    );
    setSelectedReaction((prev) => (prev === emoji ? null : emoji));
  }

  return (
    <article className="rounded-xl border border-border bg-surface-1 p-4 transition-colors sm:p-5">
      <div className="flex items-start gap-3">
        <Link href={`/u/${post.author.username}`}>
          <Avatar src={post.author.avatarUrl} name={post.author.name} size={40} />
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm">
            <Link href={`/u/${post.author.username}`} className="truncate font-semibold text-foreground hover:underline">
              {post.author.name}
            </Link>
            <span className="truncate text-muted-foreground">@{post.author.username}</span>
            <span className="text-muted-foreground">&middot;</span>
            <span className="shrink-0 text-muted-foreground">{formatRelativeTime(post.createdAt)}</span>
            <button className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-2 hover:text-foreground">
              <MoreHorizontal className="size-4" />
            </button>
          </div>

          <p className="prose-post mt-1.5 whitespace-pre-line">{post.body}</p>

          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          {post.code && (
            <div className="mt-3 overflow-hidden rounded-lg border border-border bg-[#0d1117]">
              <div className="flex items-center justify-between border-b border-white/5 px-3 py-1.5">
                <span className="text-[11px] font-medium text-zinc-400">{post.code.language}</span>
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-red-400/60" />
                  <span className="size-2 rounded-full bg-amber-400/60" />
                  <span className="size-2 rounded-full bg-emerald-400/60" />
                </div>
              </div>
              <pre className="overflow-x-auto p-3.5 font-mono text-[12.5px] leading-relaxed text-zinc-200">
                <code>{post.code.code}</code>
              </pre>
            </div>
          )}

          {post.imageUrl && (
            <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border">
              <Image src={post.imageUrl} alt="" fill unoptimized className="object-cover" />
            </div>
          )}

          <div className="mt-4 flex items-center gap-1">
            <div className="flex items-center gap-1">
              {reactions.map((reaction) => (
                <button
                  key={reaction.emoji}
                  onClick={() => toggleReaction(reaction.emoji)}
                  className={cn(
                    "flex items-center gap-1 rounded-full border px-2 py-1 text-xs font-medium transition-colors",
                    selectedReaction === reaction.emoji
                      ? "border-accent/40 bg-accent-soft text-accent"
                      : "border-border bg-surface-2 text-muted-foreground hover:bg-surface-3"
                  )}
                >
                  <span>{reaction.emoji}</span>
                  <span>{formatCompactNumber(reaction.count)}</span>
                </button>
              ))}
              <button className="flex size-7 items-center justify-center rounded-full text-muted-foreground hover:bg-surface-2">
                <SmilePlus className="size-4" />
              </button>
            </div>

            <div className="ml-auto flex items-center gap-1">
              <IconAction icon={MessageCircle} label={post.comments} />
              <IconAction icon={Repeat2} label={post.reposts} />
              <button
                onClick={() => setBookmarked((v) => !v)}
                className={cn(
                  "flex size-8 items-center justify-center rounded-md transition-colors",
                  bookmarked ? "text-accent" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                )}
              >
                <Bookmark className={cn("size-4", bookmarked && "fill-current")} />
              </button>
              <button className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-2 hover:text-foreground">
                <Share className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function IconAction({ icon: Icon, label }: { icon: typeof MessageCircle; label: number }) {
  return (
    <button className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground">
      <Icon className="size-4" />
      {label > 0 && formatCompactNumber(label)}
    </button>
  );
}
