import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { users } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/utils";

const trendingTags = [
  { tag: "rust", posts: 12400 },
  { tag: "nextjs", posts: 9800 },
  { tag: "webperf", posts: 6200 },
  { tag: "cuda", posts: 4100 },
  { tag: "devops", posts: 3600 },
];

export function RightRail() {
  const suggestions = users.slice(1, 4);

  return (
    <div className="sticky top-20 hidden w-80 shrink-0 flex-col gap-4 xl:flex">
      <Card className="p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
          <TrendingUp className="size-4 text-accent" />
          Trending in DevSpace
        </div>
        <div className="flex flex-col gap-2.5">
          {trendingTags.map((item, i) => (
            <Link
              key={item.tag}
              href="#"
              className="flex items-center justify-between rounded-lg px-2 py-1.5 -mx-2 text-sm transition-colors hover:bg-surface-2"
            >
              <span className="text-muted-foreground">
                <span className="mr-2 text-xs text-muted-foreground/60">{i + 1}</span>
                <span className="font-medium text-foreground">#{item.tag}</span>
              </span>
              <span className="text-xs text-muted-foreground">{formatCompactNumber(item.posts)} posts</span>
            </Link>
          ))}
        </div>
      </Card>

      <Card className="p-4">
        <div className="mb-3 text-sm font-semibold text-foreground">Who to follow</div>
        <div className="flex flex-col gap-3">
          {suggestions.map((user) => (
            <div key={user.id} className="flex items-center gap-3">
              <Link href={`/u/${user.username}`}>
                <Avatar src={user.avatarUrl} name={user.name} size={36} />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/u/${user.username}`} className="block truncate text-sm font-medium text-foreground hover:underline">
                  {user.name}
                </Link>
                <span className="block truncate text-xs text-muted-foreground">@{user.username}</span>
              </div>
              <Button size="sm" variant="secondary">
                Follow
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <p className="px-2 text-xs leading-relaxed text-muted-foreground">
        &copy; {new Date().getFullYear()} DevSpace &middot; <Link href="#" className="hover:text-foreground">Terms</Link> &middot;{" "}
        <Link href="#" className="hover:text-foreground">Privacy</Link>
      </p>
    </div>
  );
}
