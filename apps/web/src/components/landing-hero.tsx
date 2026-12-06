"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GitCommitHorizontal, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LandingHero() {
  return (
    <section className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 pb-28 text-center sm:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface-1/80 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur"
      >
        <span className="flex size-1.5 rounded-full bg-accent" />
        Now in open beta &mdash; 240k developers and counting
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl"
      >
        The social network<br className="hidden sm:block" /> for people who ship.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12 }}
        className="mt-5 max-w-xl text-balance text-base text-muted-foreground sm:text-lg"
      >
        Post your commits, ask hard questions, and build a profile that actually shows your work.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.18 }}
        className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
      >
        <Link href="/register" className={cn(buttonVariants({ size: "lg" }), "min-w-44")}>
          Start building
          <ArrowRight className="size-4" />
        </Link>
        <Link href="/feed" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "min-w-44")}>
          Explore the feed
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-16 w-full max-w-3xl"
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-surface-1 text-left shadow-2xl shadow-black/40">
          <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-3">
            <span className="size-2.5 rounded-full bg-red-400/70" />
            <span className="size-2.5 rounded-full bg-amber-400/70" />
            <span className="size-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 text-xs text-muted-foreground">devspace.dev/feed</span>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col gap-3 bg-surface-1 p-5">
              <div className="flex items-center gap-2">
                <span className="size-8 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500" />
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-foreground">Mira Chen</span>
                  <span className="text-[11px] text-muted-foreground">@mchen</span>
                </div>
              </div>
              <p className="text-left text-xs leading-relaxed text-muted-foreground">
                Rewrote our sidecar in Go. p99 latency 42ms &rarr; 6ms.
              </p>
              <div className="rounded-lg bg-surface-3 p-3 font-mono text-[11px] text-emerald-400">
                <span className="text-muted-foreground">{"// reuse instead of allocate"}</span>
                <br />
                {"var bufPool = sync.Pool{...}"}
              </div>
              <div className="flex items-center gap-3 pt-1 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="size-3" /> 128
                </span>
                <span className="flex items-center gap-1">
                  <GitCommitHorizontal className="size-3" /> 18
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2.5 bg-surface-1 p-5">
              {[
                { name: "Sarah Okonjo", handle: "@sarahcodes", text: "2.3x training throughput after fixing kernel alignment 🤯" },
                { name: "Karim Haddad", handle: "@devkarim", text: "Hot take: most React perf issues are unmemoized context." },
                { name: "Yuki Iwo", handle: "@yukiiwo", text: "Screen-space fog shader, 0.3ms on a 3060 ✨" },
              ].map((item) => (
                <div key={item.handle} className="flex items-start gap-2.5 rounded-lg border border-border/60 p-2.5">
                  <span className="mt-0.5 size-6 shrink-0 rounded-full bg-surface-3" />
                  <div className="flex flex-col gap-0.5 text-left">
                    <span className="text-[11px] font-medium text-foreground">
                      {item.name} <span className="text-muted-foreground">{item.handle}</span>
                    </span>
                    <span className="text-[11px] leading-snug text-muted-foreground">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
