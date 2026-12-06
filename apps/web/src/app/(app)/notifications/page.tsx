"use client";

import { useState } from "react";
import { Heart, MessageCircle, Repeat2, UserPlus, AtSign } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { notifications as mockNotifications } from "@/lib/mock-data";
import { cn, formatRelativeTime } from "@/lib/utils";

const icons = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
  mention: AtSign,
  repost: Repeat2,
};

const iconColors = {
  like: "text-rose-400 bg-rose-500/10",
  comment: "text-sky-400 bg-sky-500/10",
  follow: "text-accent bg-accent-soft",
  mention: "text-violet-400 bg-violet-500/10",
  repost: "text-emerald-400 bg-emerald-500/10",
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Notifications</h1>
            <p className="text-sm text-muted-foreground">
              {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
          >
            Mark all read
          </Button>
        </div>

        <StaggerList>
          {notifications.map((n) => {
            const Icon = icons[n.type];
            return (
              <StaggerItem key={n.id}>
                <div
                  className={cn(
                    "flex items-start gap-3 rounded-xl border border-border p-4 transition-colors",
                    n.read ? "bg-surface-1" : "bg-surface-2"
                  )}
                >
                  <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", iconColors[n.type])}>
                    <Icon className="size-4" />
                  </div>
                  <Avatar src={n.actor.avatarUrl} name={n.actor.name} size={36} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-foreground">
                      <span className="font-semibold">{n.actor.name}</span> {n.message}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{formatRelativeTime(n.createdAt)}</p>
                  </div>
                  {!n.read && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" />}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerList>
      </div>
    </PageTransition>
  );
}
