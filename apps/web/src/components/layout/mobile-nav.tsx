"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Avatar } from "@/components/ui/avatar";
import { mobileNavItems, primaryNavItems, secondaryNavItems } from "@/components/layout/nav-items";
import { currentUser } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function MobileBottomBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-border bg-surface-1/95 px-2 backdrop-blur-md lg:hidden">
      {mobileNavItems.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="relative flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium"
          >
            <div className="relative">
              <item.icon className={cn("size-5", active ? "text-accent" : "text-muted-foreground")} />
              {item.badge ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-accent px-0.5 text-[9px] font-bold text-accent-foreground">
                  {item.badge}
                </span>
              ) : null}
            </div>
            <span className={active ? "text-accent" : "text-muted-foreground"}>{item.label}</span>
            {active && (
              <motion.span
                layoutId="mobile-nav-active"
                className="absolute -top-px h-0.5 w-8 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileDrawer({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const allItems = [...primaryNavItems, ...secondaryNavItems];

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="absolute inset-y-0 left-0 flex w-72 flex-col bg-surface-1 border-r border-border"
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />
          <button onClick={onClose} className="flex size-8 items-center justify-center rounded-lg hover:bg-surface-2">
            <X className="size-4.5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3">
          {allItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active ? "bg-accent-soft text-foreground" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                )}
              >
                <item.icon className={cn("size-4.5", active ? "text-accent" : "text-muted-foreground")} />
                <span className="flex-1">{item.label}</span>
                {item.badge ? (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent/15 px-1 text-[11px] font-semibold text-accent">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <Link
          href={`/u/${currentUser.username}`}
          onClick={onClose}
          className="mx-3 mb-4 flex items-center gap-2.5 rounded-lg p-2.5 hover:bg-surface-2"
        >
          <Avatar src={currentUser.avatarUrl} name={currentUser.name} size={34} online />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium text-foreground">{currentUser.name}</span>
            <span className="truncate text-xs text-muted-foreground">@{currentUser.username}</span>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
