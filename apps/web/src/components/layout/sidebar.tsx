"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PenSquare } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Avatar } from "@/components/ui/avatar";
import { primaryNavItems, secondaryNavItems } from "@/components/layout/nav-items";
import { currentUser } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-screen w-60 shrink-0 flex-col border-r border-border bg-surface-1 lg:flex">
      <div className="flex h-16 items-center px-5">
        <Link href="/feed">
          <Logo />
        </Link>
      </div>

      <div className="px-3">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-sm font-medium text-accent-foreground shadow-sm shadow-accent/20 transition-transform hover:brightness-105 active:scale-[0.98]">
          <PenSquare className="size-4" />
          New post
        </button>
      </div>

      <nav className="mt-6 flex flex-1 flex-col gap-0.5 overflow-y-auto px-3">
        {primaryNavItems.map((item) => {
          const active = pathname === item.href;
          return (
            <NavLink key={item.href} href={item.href} active={active}>
              <item.icon className={cn("size-4.5", active ? "text-accent" : "text-muted-foreground")} />
              {item.label}
            </NavLink>
          );
        })}

        <div className="my-3 h-px bg-border" />

        {secondaryNavItems.map((item) => {
          const active = pathname === item.href;
          return (
            <NavLink key={item.href} href={item.href} active={active}>
              <item.icon className={cn("size-4.5", active ? "text-accent" : "text-muted-foreground")} />
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent/15 px-1 text-[11px] font-semibold text-accent">
                  {item.badge}
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </nav>

      <Link
        href={`/u/${currentUser.username}`}
        className="mx-3 mb-4 flex items-center gap-2.5 rounded-lg p-2.5 transition-colors hover:bg-surface-2"
      >
        <Avatar src={currentUser.avatarUrl} name={currentUser.name} size={34} online />
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium text-foreground">{currentUser.name}</span>
          <span className="truncate text-xs text-muted-foreground">@{currentUser.username}</span>
        </div>
      </Link>
    </aside>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active ? "bg-accent-soft text-foreground" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}
