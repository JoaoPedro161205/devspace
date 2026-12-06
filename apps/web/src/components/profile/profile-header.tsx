"use client";

import Image from "next/image";
import { useState } from "react";
import { BadgeCheck, CalendarDays, Link2, MapPin, MessageCircle, MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { User } from "@/lib/mock-data";
import { formatCompactNumber } from "@/lib/utils";

export function ProfileHeader({ user, isOwnProfile }: { user: User; isOwnProfile?: boolean }) {
  const [following, setFollowing] = useState(false);

  return (
    <div className="border-b border-border bg-surface-1">
      <div className="relative h-40 w-full overflow-hidden sm:h-56">
        <Image src={user.bannerUrl} alt="" fill unoptimized priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-1 via-transparent to-black/10" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-3 -mt-10 sm:-mt-12">
          <Avatar
            src={user.avatarUrl}
            name={user.name}
            size={96}
            ring
            className="rounded-full border-4 border-surface-1"
          />
          <div className="mb-1 flex items-center gap-2">
            {isOwnProfile ? (
              <Button variant="secondary" size="sm">
                Edit profile
              </Button>
            ) : (
              <>
                <Button variant="secondary" size="icon">
                  <MessageCircle className="size-4" />
                </Button>
                <Button
                  size="sm"
                  variant={following ? "secondary" : "default"}
                  onClick={() => setFollowing((v) => !v)}
                >
                  {following ? "Following" : "Follow"}
                </Button>
              </>
            )}
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="size-4" />
            </Button>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-3 pb-5">
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl font-semibold text-foreground">{user.name}</h1>
              {user.verified && <BadgeCheck className="size-4.5 text-accent" />}
            </div>
            <span className="text-sm text-muted-foreground">@{user.username}</span>
          </div>

          <p className="max-w-2xl text-sm leading-relaxed text-foreground">{user.bio}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {user.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                {user.location}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" />
              Joined {new Date(user.joinedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </span>
            <span className="flex items-center gap-1.5">
              <Link2 className="size-3.5" />
              github.com/{user.username}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {user.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          <div className="flex items-center gap-5 text-sm">
            <span className="text-foreground">
              <strong className="font-semibold">{formatCompactNumber(user.posts)}</strong>{" "}
              <span className="text-muted-foreground">Posts</span>
            </span>
            <span className="text-foreground">
              <strong className="font-semibold">{formatCompactNumber(user.followers)}</strong>{" "}
              <span className="text-muted-foreground">Followers</span>
            </span>
            <span className="text-foreground">
              <strong className="font-semibold">{formatCompactNumber(user.following)}</strong>{" "}
              <span className="text-muted-foreground">Following</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
