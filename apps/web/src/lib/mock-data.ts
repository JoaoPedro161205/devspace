export type User = {
  id: string;
  username: string;
  name: string;
  avatarUrl: string;
  bannerUrl: string;
  bio: string;
  location?: string;
  stack: string[];
  followers: number;
  following: number;
  posts: number;
  joinedAt: string;
  verified?: boolean;
};

export type CodeSnippet = {
  language: string;
  code: string;
};

export type Post = {
  id: string;
  author: User;
  createdAt: string;
  body: string;
  tags: string[];
  code?: CodeSnippet;
  imageUrl?: string;
  reactions: { emoji: string; count: number }[];
  comments: number;
  reposts: number;
  bookmarked?: boolean;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  stars: number;
  forks: number;
  language: string;
  languageColor: string;
  updatedAt: string;
};

export type Community = {
  id: string;
  name: string;
  description: string;
  members: number;
  iconUrl: string;
  tags: string[];
  online: number;
};

export type Notification = {
  id: string;
  type: "like" | "comment" | "follow" | "mention" | "repost";
  actor: Pick<User, "username" | "name" | "avatarUrl">;
  message: string;
  createdAt: string;
  read: boolean;
};

export type Conversation = {
  id: string;
  user: Pick<User, "username" | "name" | "avatarUrl">;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
  online?: boolean;
};

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  coverUrl: string;
  author: Pick<User, "username" | "name" | "avatarUrl">;
  readTime: number;
  publishedAt: string;
  tags: string[];
  claps: number;
};

export type Question = {
  id: string;
  title: string;
  body: string;
  author: Pick<User, "username" | "name" | "avatarUrl">;
  tags: string[];
  votes: number;
  answers: number;
  views: number;
  createdAt: string;
  answered?: boolean;
};

function avatar(seed: string) {
  return `https://api.dicebear.com/9.x/glass/svg?seed=${encodeURIComponent(seed)}`;
}

export const currentUser: User = {
  id: "u0",
  username: "you",
  name: "Alex Rivera",
  avatarUrl: avatar("alex-rivera"),
  bannerUrl:
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop",
  bio: "Building developer tools. Rust by day, TypeScript by night. Open source addict.",
  location: "Lisbon, PT",
  stack: ["TypeScript", "Rust", "Next.js", "PostgreSQL", "Docker"],
  followers: 1240,
  following: 312,
  posts: 87,
  joinedAt: "2022-03-14",
  verified: true,
};

export const users: User[] = [
  currentUser,
  {
    id: "u1",
    username: "mchen",
    name: "Mira Chen",
    avatarUrl: avatar("mira-chen"),
    bannerUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1600&auto=format&fit=crop",
    bio: "Distributed systems engineer. Ex-Stripe. Writing about Go and infra.",
    location: "Berlin, DE",
    stack: ["Go", "Kubernetes", "gRPC", "Terraform"],
    followers: 8920,
    following: 140,
    posts: 214,
    joinedAt: "2020-11-02",
    verified: true,
  },
  {
    id: "u2",
    username: "devkarim",
    name: "Karim Haddad",
    avatarUrl: avatar("karim-haddad"),
    bannerUrl:
      "https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=1600&auto=format&fit=crop",
    bio: "Frontend architect. React performance nerd. Building devspace-ui in public.",
    location: "Remote",
    stack: ["React", "TypeScript", "WebGL", "Tailwind"],
    followers: 4310,
    following: 587,
    posts: 356,
    joinedAt: "2021-06-19",
  },
  {
    id: "u3",
    username: "sarahcodes",
    name: "Sarah Okonjo",
    avatarUrl: avatar("sarah-okonjo"),
    bannerUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1600&auto=format&fit=crop",
    bio: "ML infra @ a startup you've heard of. Python, CUDA, occasional rants.",
    location: "Toronto, CA",
    stack: ["Python", "PyTorch", "CUDA", "Kubernetes"],
    followers: 6120,
    following: 233,
    posts: 128,
    joinedAt: "2023-01-08",
  },
  {
    id: "u4",
    username: "yukiiwo",
    name: "Yuki Iwo",
    avatarUrl: avatar("yuki-iwo"),
    bannerUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop",
    bio: "Game dev, shader wizardry, Rust enjoyer.",
    location: "Tokyo, JP",
    stack: ["Rust", "WGSL", "Bevy"],
    followers: 2870,
    following: 190,
    posts: 92,
    joinedAt: "2022-09-27",
  },
];

export const posts: Post[] = [
  {
    id: "p1",
    author: users[1],
    createdAt: "2026-07-14T09:12:00Z",
    body: "Spent the weekend rewriting our service mesh sidecar in Go. p99 latency dropped from 42ms to 6ms. Sometimes the boring solution (fewer allocations, reused buffers) beats the clever one.",
    tags: ["go", "performance", "infra"],
    code: {
      language: "go",
      code: `func (b *Buffer) Reset() {\n    b.data = b.data[:0]\n    b.pos = 0\n}\n\n// reuse instead of allocate\nvar bufPool = sync.Pool{\n    New: func() any { return &Buffer{} },\n}`,
    },
    reactions: [
      { emoji: "🚀", count: 128 },
      { emoji: "🔥", count: 64 },
      { emoji: "👍", count: 21 },
    ],
    comments: 18,
    reposts: 9,
  },
  {
    id: "p2",
    author: users[2],
    createdAt: "2026-07-14T07:45:00Z",
    body: "Hot take: most \"React performance\" issues are just unmemoized context values re-rendering the entire tree. Before reaching for `React.memo` everywhere, check what your providers are doing.",
    tags: ["react", "webperf"],
    reactions: [
      { emoji: "💯", count: 342 },
      { emoji: "🧠", count: 88 },
    ],
    comments: 47,
    reposts: 31,
    bookmarked: true,
  },
  {
    id: "p3",
    author: users[3],
    createdAt: "2026-07-13T22:03:00Z",
    body: "Finally got flash-attention-2 kernels compiling cleanly on our internal CUDA fork. Training throughput up 2.3x on the same A100 fleet. Writing up the whole debugging saga this week.",
    tags: ["ml", "cuda", "pytorch"],
    imageUrl:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1400&auto=format&fit=crop",
    reactions: [
      { emoji: "🤯", count: 210 },
      { emoji: "🚀", count: 95 },
    ],
    comments: 26,
    reposts: 14,
  },
  {
    id: "p4",
    author: users[4],
    createdAt: "2026-07-13T18:30:00Z",
    body: "Shader of the day: screen-space fog using a raymarched depth buffer. Runs at 0.3ms on a 3060. Full breakdown + WGSL source in the thread.",
    tags: ["gamedev", "shaders", "rust"],
    code: {
      language: "wgsl",
      code: `fn fog(depth: f32, density: f32) -> f32 {\n    let d = depth * density;\n    return 1.0 - exp(-d * d);\n}`,
    },
    reactions: [
      { emoji: "✨", count: 156 },
      { emoji: "🎮", count: 72 },
    ],
    comments: 12,
    reposts: 8,
  },
  {
    id: "p5",
    author: currentUser,
    createdAt: "2026-07-13T15:00:00Z",
    body: "Shipped v2 of our CLI today — rewritten in Rust, 40x faster cold start than the old Node version. Binary size down too. Open sourcing the whole thing tomorrow.",
    tags: ["rust", "cli", "opensource"],
    reactions: [
      { emoji: "🔥", count: 89 },
      { emoji: "🚀", count: 44 },
    ],
    comments: 9,
    reposts: 6,
  },
];

export const projects: Project[] = [
  {
    id: "pr1",
    name: "hyperqueue",
    description: "A lock-free, sharded job queue for Go services with built-in backpressure and metrics.",
    stack: ["Go", "Redis"],
    stars: 3420,
    forks: 210,
    language: "Go",
    languageColor: "#00ADD8",
    updatedAt: "2026-07-12",
  },
  {
    id: "pr2",
    name: "devspace-ui",
    description: "Headless, accessible React component primitives styled for dark-first developer tools.",
    stack: ["React", "TypeScript", "Radix"],
    stars: 5910,
    forks: 402,
    language: "TypeScript",
    languageColor: "#3178c6",
    updatedAt: "2026-07-10",
  },
  {
    id: "pr3",
    name: "tensorforge",
    description: "Custom CUDA kernels and PyTorch bindings for sparse attention at scale.",
    stack: ["Python", "CUDA", "C++"],
    stars: 2140,
    forks: 133,
    language: "Python",
    languageColor: "#3572A5",
    updatedAt: "2026-07-08",
  },
  {
    id: "pr4",
    name: "photon-engine",
    description: "A tiny 2D/3D hybrid game engine focused on shader experimentation.",
    stack: ["Rust", "WGSL"],
    stars: 1875,
    forks: 96,
    language: "Rust",
    languageColor: "#dea584",
    updatedAt: "2026-07-05",
  },
  {
    id: "pr5",
    name: "cli-forge",
    description: "Scaffold blazing-fast Rust CLIs with batteries-included config, logging and updater.",
    stack: ["Rust"],
    stars: 980,
    forks: 54,
    language: "Rust",
    languageColor: "#dea584",
    updatedAt: "2026-07-01",
  },
  {
    id: "pr6",
    name: "meshctl",
    description: "A lightweight control plane CLI for managing service mesh sidecars in k8s.",
    stack: ["Go", "Kubernetes"],
    stars: 1420,
    forks: 88,
    language: "Go",
    languageColor: "#00ADD8",
    updatedAt: "2026-06-27",
  },
];

export const communities: Community[] = [
  {
    id: "c1",
    name: "Rust Together",
    description: "Everything Rust — from borrow checker rants to production war stories.",
    members: 48200,
    iconUrl: avatar("rust-together"),
    tags: ["rust", "systems"],
    online: 1284,
  },
  {
    id: "c2",
    name: "Frontend Guild",
    description: "React, Vue, Svelte — framework wars welcome but rate-limited.",
    members: 92100,
    iconUrl: avatar("frontend-guild"),
    tags: ["react", "css", "webperf"],
    online: 3021,
  },
  {
    id: "c3",
    name: "ML Systems",
    description: "Training infra, kernels, distributed systems for machine learning.",
    members: 31700,
    iconUrl: avatar("ml-systems"),
    tags: ["ml", "cuda", "infra"],
    online: 742,
  },
  {
    id: "c4",
    name: "Indie Game Devs",
    description: "Shipping small games, sharing shaders, and surviving Steam launches.",
    members: 18900,
    iconUrl: avatar("indie-devs"),
    tags: ["gamedev", "shaders"],
    online: 512,
  },
  {
    id: "c5",
    name: "DevOps Collective",
    description: "Kubernetes, Terraform, on-call horror stories and incident postmortems.",
    members: 27400,
    iconUrl: avatar("devops-collective"),
    tags: ["devops", "k8s", "terraform"],
    online: 640,
  },
];

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "like",
    actor: users[1],
    message: "liked your post about Rust CLI v2",
    createdAt: "2026-07-14T10:02:00Z",
    read: false,
  },
  {
    id: "n2",
    type: "follow",
    actor: users[3],
    message: "started following you",
    createdAt: "2026-07-14T08:40:00Z",
    read: false,
  },
  {
    id: "n3",
    type: "comment",
    actor: users[2],
    message: 'commented: "this is exactly the fix we needed, thank you!"',
    createdAt: "2026-07-13T21:15:00Z",
    read: false,
  },
  {
    id: "n4",
    type: "mention",
    actor: users[4],
    message: "mentioned you in Indie Game Devs",
    createdAt: "2026-07-13T14:22:00Z",
    read: true,
  },
  {
    id: "n5",
    type: "repost",
    actor: users[1],
    message: "reposted your benchmark thread",
    createdAt: "2026-07-12T09:05:00Z",
    read: true,
  },
];

export const conversations: Conversation[] = [
  {
    id: "conv1",
    user: users[1],
    lastMessage: "Yeah the buffer pool approach is solid, ship it",
    lastMessageAt: "2026-07-14T10:20:00Z",
    unread: 2,
    online: true,
  },
  {
    id: "conv2",
    user: users[2],
    lastMessage: "Can you review my PR on devspace-ui?",
    lastMessageAt: "2026-07-14T08:05:00Z",
    unread: 0,
    online: true,
  },
  {
    id: "conv3",
    user: users[3],
    lastMessage: "Sent you the kernel benchmark notebook",
    lastMessageAt: "2026-07-13T19:40:00Z",
    unread: 1,
  },
  {
    id: "conv4",
    user: users[4],
    lastMessage: "That fog shader is beautiful, teach me",
    lastMessageAt: "2026-07-12T16:12:00Z",
    unread: 0,
  },
];

export const articles: Article[] = [
  {
    id: "a1",
    title: "Debugging a 2x throughput regression in our CUDA kernels",
    excerpt:
      "A deep dive into how a single misaligned memory access tanked our training throughput, and the tooling we built to catch it earlier.",
    coverUrl:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1400&auto=format&fit=crop",
    author: users[3],
    readTime: 11,
    publishedAt: "2026-07-10",
    tags: ["cuda", "ml", "performance"],
    claps: 1420,
  },
  {
    id: "a2",
    title: "Why we rewrote our sidecar proxy in Go (and regretted nothing)",
    excerpt:
      "Latency, memory footprint, and operational simplicity — the real story behind our service mesh migration.",
    coverUrl:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1400&auto=format&fit=crop",
    author: users[1],
    readTime: 8,
    publishedAt: "2026-07-08",
    tags: ["go", "infra"],
    claps: 980,
  },
  {
    id: "a3",
    title: "The context re-render trap: a React performance postmortem",
    excerpt:
      "Three production incidents, one root cause: unmemoized provider values. Here's how we fixed it for good.",
    coverUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1400&auto=format&fit=crop",
    author: users[2],
    readTime: 6,
    publishedAt: "2026-07-05",
    tags: ["react", "webperf"],
    claps: 2310,
  },
];

export const questions: Question[] = [
  {
    id: "q1",
    title: "Best way to share state between Server Components and Client Components without prop drilling?",
    body: "I have a deeply nested client component tree that needs access to data fetched in a server component. Context doesn't work across the boundary. What's the idiomatic App Router pattern here?",
    author: users[2],
    tags: ["nextjs", "react", "app-router"],
    votes: 84,
    answers: 6,
    views: 3200,
    createdAt: "2026-07-14T06:00:00Z",
    answered: true,
  },
  {
    id: "q2",
    title: "Postgres: is a partial index worth it for a soft-delete column with 95% false?",
    body: "We have `deleted_at IS NULL` on almost every query. Table is ~40M rows. Considering a partial index vs a plain btree. Anyone benchmarked this at scale?",
    author: users[1],
    tags: ["postgresql", "database", "performance"],
    votes: 52,
    answers: 4,
    views: 1900,
    createdAt: "2026-07-13T12:00:00Z",
    answered: true,
  },
  {
    id: "q3",
    title: "How do you structure integration tests for a gRPC service with 20+ endpoints?",
    body: "Looking for patterns beyond one giant test file. Table-driven tests help but fixture setup is getting unwieldy.",
    author: users[4],
    tags: ["go", "grpc", "testing"],
    votes: 27,
    answers: 2,
    views: 740,
    createdAt: "2026-07-12T09:30:00Z",
    answered: false,
  },
];
