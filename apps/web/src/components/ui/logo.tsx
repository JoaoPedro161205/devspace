import { cn } from "@/lib/utils";

export function Logo({ className, iconOnly }: { className?: string; iconOnly?: boolean }) {
  return (
    <div className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <span className="relative flex size-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-teal-500 text-[15px] font-bold text-zinc-950">
        {"</>"}
      </span>
      {!iconOnly && <span className="text-[15px] text-foreground">DevSpace</span>}
    </div>
  );
}
