"use client";

import { useState } from "react";
import { Paperclip, Phone, Search, Send, Video } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { PageTransition } from "@/components/page-transition";
import { conversations } from "@/lib/mock-data";
import { cn, formatRelativeTime } from "@/lib/utils";

type Bubble = { fromMe: boolean; text: string; time: string };

const mockThread: Bubble[] = [
  { fromMe: false, text: "hey, did you see the buffer pool numbers from last night's run?", time: "10:02" },
  { fromMe: true, text: "yeah just checked, p99 dropped to 6ms 🔥", time: "10:05" },
  { fromMe: false, text: "insane. what changed exactly?", time: "10:06" },
  { fromMe: true, text: "reused buffers via sync.Pool instead of allocating per request, plus batched the flush", time: "10:08" },
  { fromMe: false, text: "the buffer pool approach is solid, ship it", time: "10:20" },
];

export default function MessagesPage() {
  const [activeId, setActiveId] = useState(conversations[0].id);
  const active = conversations.find((c) => c.id === activeId)!;

  return (
    <PageTransition>
      <div className="mx-auto flex h-[calc(100vh-4rem)] max-w-6xl">
        <aside className="hidden w-full max-w-xs flex-col border-r border-border sm:flex">
          <div className="border-b border-border p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search messages..."
                className="h-9 w-full rounded-lg border border-border bg-surface-2 pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-accent/60 focus-visible:ring-2 focus-visible:ring-accent/20"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveId(conv.id)}
                className={cn(
                  "flex w-full items-center gap-3 border-b border-border/50 px-3 py-3 text-left transition-colors",
                  activeId === conv.id ? "bg-surface-2" : "hover:bg-surface-2/60"
                )}
              >
                <Avatar src={conv.user.avatarUrl} name={conv.user.name} size={42} online={conv.online} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium text-foreground">{conv.user.name}</span>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{formatRelativeTime(conv.lastMessageAt)}</span>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground">
                    {conv.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </aside>

        <section className="flex flex-1 flex-col">
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Avatar src={active.user.avatarUrl} name={active.user.name} size={38} online={active.online} />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{active.user.name}</p>
              <p className="text-xs text-muted-foreground">{active.online ? "Online" : "Offline"}</p>
            </div>
            <button className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-2">
              <Phone className="size-4" />
            </button>
            <button className="flex size-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-2">
              <Video className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 scrollbar-thin">
            {mockThread.map((bubble, i) => (
              <div key={i} className={cn("flex", bubble.fromMe ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "max-w-xs rounded-2xl px-3.5 py-2 text-sm leading-relaxed sm:max-w-sm",
                    bubble.fromMe ? "bg-accent text-accent-foreground" : "bg-surface-2 text-foreground"
                  )}
                >
                  {bubble.text}
                  <span
                    className={cn(
                      "mt-1 block text-[10px]",
                      bubble.fromMe ? "text-accent-foreground/70" : "text-muted-foreground"
                    )}
                  >
                    {bubble.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-border p-3">
            <button className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-2">
              <Paperclip className="size-4" />
            </button>
            <input
              placeholder={`Message @${active.user.username}...`}
              className="h-10 flex-1 rounded-lg border border-border bg-surface-2 px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-accent/60 focus-visible:ring-2 focus-visible:ring-accent/20"
            />
            <button className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground hover:brightness-105">
              <Send className="size-4" />
            </button>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
