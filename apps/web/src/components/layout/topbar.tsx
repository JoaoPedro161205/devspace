"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { currentUser } from "@/lib/mock-data";
import { usePathname } from "next/navigation";
import { MobileDrawer } from "@/components/layout/mobile-nav";

const TITLES: Record<string, string> = {
  "/feed": "Feed",
  "/explore": "Explore",
  "/ask": "Ask",
  "/articles": "Articles",
  "/projects": "Projects",
  "/communities": "Communities",
  "/messages": "Messages",
  "/notifications": "Notifications",
  "/settings": "Settings",
};

function titleFromPath(pathname: string): string {
  if (TITLES[pathname]) return TITLES[pathname];
  if (pathname.startsWith("/u/")) return "Profile";
  return "DevSpace";
}

export function Topbar({ title }: { title?: string }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const resolvedTitle = title ?? titleFromPath(pathname);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6">
        <button
          onClick={() => setDrawerOpen(true)}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-2 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>

        <h1 className="hidden shrink-0 text-base font-semibold text-foreground sm:block">{resolvedTitle}</h1>

        <div className="relative ml-auto w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search DevSpace..."
            className="h-9 w-full rounded-lg border border-border bg-surface-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus-visible:border-accent/60 focus-visible:ring-2 focus-visible:ring-accent/20"
          />
        </div>

        <Avatar src={currentUser.avatarUrl} name={currentUser.name} size={32} className="shrink-0 lg:hidden" />
      </header>

      <AnimatePresence>
        {drawerOpen && <MobileDrawer onClose={() => setDrawerOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

export function CloseDrawerButton({ onClose }: { onClose: () => void }) {
  return (
    <button onClick={onClose} className="flex size-8 items-center justify-center rounded-lg hover:bg-surface-2">
      <X className="size-4.5" />
    </button>
  );
}
