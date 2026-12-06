import Link from "next/link";
import {
  ArrowRight,
  GitBranch,
  MessageSquare,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { buttonVariants } from "@/components/ui/button";
import { LandingHero } from "@/components/landing-hero";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Terminal,
    title: "Ship in public",
    description: "Post progress, code snippets and demos. No fluff — just what you're actually building.",
  },
  {
    icon: MessageSquare,
    title: "Ask real questions",
    description: "Get answers from developers who've hit the same wall. Threaded, tagged, searchable.",
  },
  {
    icon: GitBranch,
    title: "Showcase your stack",
    description: "Link repos, pin projects, and let your profile do the talking during interviews.",
  },
  {
    icon: Users,
    title: "Find your people",
    description: "Communities for every stack — Rust, ML infra, gamedev, DevOps and beyond.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-radial-fade" />
      <div
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.18] blur-[120px]"
        style={{ background: "radial-gradient(circle, #2dd4bf, transparent 70%)" }}
      />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#features" className="transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#communities" className="transition-colors hover:text-foreground">
            Communities
          </a>
          <a href="#" className="transition-colors hover:text-foreground">
            Changelog
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:block">
            Sign in
          </Link>
          <Link href="/register" className={cn(buttonVariants({ size: "sm" }))}>
            Get started
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </header>

      <LandingHero />

      <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 flex flex-col items-start gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-1 px-3 py-1 text-xs font-medium text-accent">
            <Sparkles className="size-3.5" />
            Built for how developers actually work
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">
            Everything except the algorithm anxiety
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="group flex flex-col gap-3 bg-surface-1 p-6 transition-colors hover:bg-surface-2">
              <div className="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <feature.icon className="size-4.5" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="communities" className="relative z-10 mx-auto max-w-6xl px-6 pb-28">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface-1">
          <div className="flex flex-col items-center gap-5 px-6 py-16 text-center">
            <h2 className="max-w-lg text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Your commits deserve an audience.
            </h2>
            <p className="max-w-md text-sm text-muted-foreground">
              Join 240,000+ developers already sharing their work on DevSpace.
            </p>
            <Link href="/register" className={cn(buttonVariants({ size: "lg" }))}>
              Create your profile
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-border px-6 py-8 text-xs text-muted-foreground sm:flex-row">
        <Logo iconOnly className="opacity-70" />
        <p>&copy; {new Date().getFullYear()} DevSpace. Built by developers, for developers.</p>
      </footer>
    </div>
  );
}
