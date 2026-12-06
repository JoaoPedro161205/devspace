"use client";

import { notFound } from "next/navigation";
import { useState } from "react";
import { use } from "react";
import { PostCard } from "@/components/feed/post-card";
import { ProfileHeader } from "@/components/profile/profile-header";
import { ProjectsGrid } from "@/components/profile/projects-grid";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { currentUser, posts, projects, users } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const tabs = ["Posts", "Projects", "About"] as const;
type Tab = (typeof tabs)[number];

export default function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const user = users.find((u) => u.username === username);
  const [tab, setTab] = useState<Tab>("Posts");

  if (!user) notFound();

  const userPosts = posts.filter((p) => p.author.username === username);
  const userProjects = projects.slice(0, 4);

  return (
    <PageTransition>
      <ProfileHeader user={user} isOwnProfile={user.username === currentUser.username} />

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex gap-1 rounded-lg border border-border bg-surface-1 p-1 w-fit">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
                tab === t ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Posts" && (
          <StaggerList>
            {userPosts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No posts yet.</p>
            ) : (
              userPosts.map((post) => (
                <StaggerItem key={post.id}>
                  <PostCard post={post} />
                </StaggerItem>
              ))
            )}
          </StaggerList>
        )}

        {tab === "Projects" && <ProjectsGrid projects={userProjects} />}

        {tab === "About" && (
          <div className="max-w-2xl rounded-xl border border-border bg-surface-1 p-5 text-sm leading-relaxed text-muted-foreground">
            <p>{user.bio}</p>
            <p className="mt-3">
              Working primarily with <span className="text-foreground">{user.stack.join(", ")}</span>. Based in{" "}
              {user.location ?? "planet Earth"}.
            </p>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
