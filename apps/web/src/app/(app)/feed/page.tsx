"use client";

import { useQuery } from "@tanstack/react-query";
import { Composer } from "@/components/feed/composer";
import { PostCard } from "@/components/feed/post-card";
import { RightRail } from "@/components/feed/right-rail";
import { PageTransition, StaggerItem, StaggerList } from "@/components/page-transition";
import { posts as mockPosts } from "@/lib/mock-data";

async function fetchFeed() {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return mockPosts;
}

export default function FeedPage() {
  const { data: posts } = useQuery({ queryKey: ["feed"], queryFn: fetchFeed, initialData: mockPosts });

  return (
    <PageTransition>
      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-6 sm:px-6">
        <div className="flex w-full max-w-2xl flex-col gap-4">
          <Composer />
          <StaggerList>
            {posts.map((post) => (
              <StaggerItem key={post.id}>
                <PostCard post={post} />
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
        <RightRail />
      </div>
    </PageTransition>
  );
}
