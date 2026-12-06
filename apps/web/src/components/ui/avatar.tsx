import Image from "next/image";
import { cn } from "@/lib/utils";
import { initials } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  name: string;
  size?: number;
  className?: string;
  ring?: boolean;
  online?: boolean;
}

export function Avatar({ src, name, size = 40, className, ring, online }: AvatarProps) {
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: size, height: size }}>
      <div
        className={cn(
          "size-full overflow-hidden rounded-full bg-surface-3 text-muted-foreground",
          ring && "ring-2 ring-accent/40 ring-offset-2 ring-offset-background"
        )}
      >
        {src ? (
          <Image src={src} alt={name} width={size} height={size} className="size-full object-cover" unoptimized />
        ) : (
          <div className="flex size-full items-center justify-center text-xs font-semibold">
            {initials(name)}
          </div>
        )}
      </div>
      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 block size-3 rounded-full border-2 border-background bg-emerald-400" />
      )}
    </div>
  );
}
