/**
 * DevSpace database seeder.
 *
 * Populates the database with a realistic set of demo data: roles &
 * permissions, gamification levels/badges, topics & tags, users with full
 * profiles, a social graph, posts/comments/reactions, communities, articles,
 * snippets, Q&A, portfolios/projects, jobs, and a couple of conversations.
 *
 * Run with: `pnpm --filter api prisma:seed` (or `ts-node prisma/seed.ts`)
 */

import { PrismaClient, PostType, PostVisibility, ReactionType, CommunityRole, JobType, ReportTargetType, VoteType } from '@prisma/client';
import { faker } from '@faker-js/faker';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const SEED_PASSWORD = 'DevSpace123!';
const USER_COUNT = 24;
const POSTS_PER_USER = 3;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

async function seedRolesAndPermissions() {
  const permissionDefs = [
    { key: 'users.read', resource: 'users', action: 'read' },
    { key: 'users.write', resource: 'users', action: 'write' },
    { key: 'posts.moderate', resource: 'posts', action: 'moderate' },
    { key: 'communities.manage', resource: 'communities', action: 'manage' },
    { key: 'billing.manage', resource: 'billing', action: 'manage' },
    { key: 'system.admin', resource: 'system', action: 'admin' },
  ];

  const permissions = await Promise.all(
    permissionDefs.map((p) =>
      prisma.permission.upsert({
        where: { key: p.key },
        update: {},
        create: { ...p, description: `Allows ${p.action} on ${p.resource}` },
      }),
    ),
  );

  const roleDefs = [
    { name: 'admin', description: 'Full platform administrator', isSystem: true, permissionKeys: permissionDefs.map((p) => p.key) },
    { name: 'moderator', description: 'Content moderator', isSystem: true, permissionKeys: ['posts.moderate', 'users.read'] },
    { name: 'member', description: 'Standard member', isSystem: true, permissionKeys: ['users.read'] },
  ];

  const roles: Record<string, string> = {};
  for (const roleDef of roleDefs) {
    const role = await prisma.role.upsert({
      where: { name: roleDef.name },
      update: {},
      create: { name: roleDef.name, description: roleDef.description, isSystem: roleDef.isSystem },
    });
    roles[roleDef.name] = role.id;

    for (const key of roleDef.permissionKeys) {
      const permission = permissions.find((p) => p.key === key)!;
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: role.id, permissionId: permission.id } },
        update: {},
        create: { roleId: role.id, permissionId: permission.id },
      });
    }
  }

  return roles;
}

async function seedLevels() {
  const levelDefs = [
    { level: 1, title: 'Newcomer', minXp: 0 },
    { level: 2, title: 'Contributor', minXp: 100 },
    { level: 3, title: 'Builder', minXp: 500 },
    { level: 4, title: 'Maintainer', minXp: 1500 },
    { level: 5, title: 'Core Developer', minXp: 5000 },
    { level: 6, title: 'Legend', minXp: 15000 },
  ];

  const levels = [];
  for (const def of levelDefs) {
    levels.push(
      await prisma.level.upsert({
        where: { level: def.level },
        update: {},
        create: def,
      }),
    );
  }
  return levels;
}

async function seedBadges() {
  const badgeDefs = [
    { name: 'Early Adopter', description: 'Joined DevSpace in its first year', xpReward: 50 },
    { name: 'First Post', description: 'Published your first post', xpReward: 10 },
    { name: 'Helpful Answer', description: 'Received an accepted answer', xpReward: 30 },
    { name: 'Community Builder', description: 'Created a thriving community', xpReward: 100 },
    { name: 'Open Source Hero', description: 'Maintains a popular open source project', xpReward: 150 },
    { name: 'Code Reviewer', description: 'Left 50+ helpful code review comments', xpReward: 40 },
  ];

  const badges = [];
  for (const def of badgeDefs) {
    badges.push(
      await prisma.badge.upsert({
        where: { name: def.name },
        update: {},
        create: def,
      }),
    );
  }
  return badges;
}

async function seedTopicsAndTags() {
  const topicDefs = [
    'Frontend', 'Backend', 'DevOps', 'Mobile', 'AI & Machine Learning',
    'Data Engineering', 'Career', 'Open Source', 'Cloud & Infrastructure', 'Security',
  ];
  const topics = [];
  for (const name of topicDefs) {
    topics.push(
      await prisma.topic.upsert({
        where: { slug: slugify(name) },
        update: {},
        create: { name, slug: slugify(name), description: `Everything about ${name.toLowerCase()}` },
      }),
    );
  }

  const tagDefs = [
    'javascript', 'typescript', 'react', 'nextjs', 'nodejs', 'python',
    'rust', 'go', 'kubernetes', 'docker', 'postgresql', 'graphql',
    'aws', 'career-advice', 'open-source', 'ai', 'testing', 'system-design',
  ];
  const tags = [];
  for (const name of tagDefs) {
    tags.push(
      await prisma.tag.upsert({
        where: { slug: slugify(name) },
        update: {},
        create: { name, slug: slugify(name) },
      }),
    );
  }

  return { topics, tags };
}

async function seedUsers(roleIds: Record<string, string>, levels: Awaited<ReturnType<typeof seedLevels>>) {
  const passwordHash = await bcrypt.hash(SEED_PASSWORD, 10);

  const foundingUsers = [
    { username: 'ada.lovelace', email: 'ada@devspace.dev', displayName: 'Ada Lovelace', headline: 'Systems Engineer @ DevSpace' },
    { username: 'linus.t', email: 'linus@devspace.dev', displayName: 'Linus T.', headline: 'Kernel Hacker & OSS Maintainer' },
    { username: 'grace.hopper', email: 'grace@devspace.dev', displayName: 'Grace Hopper', headline: 'Compiler Enthusiast' },
    { username: 'ada.dev', email: 'admin@devspace.dev', displayName: 'DevSpace Admin', headline: 'Platform Team' },
  ];

  const users = [];

  for (const [index, def] of foundingUsers.entries()) {
    const user = await prisma.user.upsert({
      where: { email: def.email },
      update: {},
      create: {
        email: def.email,
        username: def.username,
        passwordHash,
        status: 'ACTIVE',
        isEmailVerified: true,
        currentXp: faker.number.int({ min: 200, max: 8000 }),
        currentLevelId: faker.helpers.arrayElement(levels).id,
        profile: {
          create: {
            displayName: def.displayName,
            headline: def.headline,
            bio: faker.person.bio(),
            avatarUrl: faker.image.avatarGitHub(),
            location: faker.location.city(),
            company: 'DevSpace',
            websiteUrl: faker.internet.url(),
            isOpenToWork: faker.datatype.boolean(),
          },
        },
        settings: { create: {} },
        socialLinks: {
          create: {
            github: `https://github.com/${def.username}`,
            twitter: `https://twitter.com/${def.username}`,
            linkedin: `https://linkedin.com/in/${def.username}`,
          },
        },
        roles: {
          create: [{ roleId: index === 3 ? roleIds.admin : roleIds.member }],
        },
      },
    });
    users.push(user);
  }

  for (let i = 0; i < USER_COUNT; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const username = `${firstName}.${lastName}`.toLowerCase().replace(/[^a-z0-9._-]/g, '');
    const email = faker.internet.email({ firstName, lastName }).toLowerCase();

    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        username: `${username}${i}`,
        passwordHash,
        status: 'ACTIVE',
        isEmailVerified: true,
        currentXp: faker.number.int({ min: 0, max: 6000 }),
        currentLevelId: faker.helpers.arrayElement(levels).id,
        lastLoginAt: faker.date.recent({ days: 30 }),
        profile: {
          create: {
            displayName: `${firstName} ${lastName}`,
            headline: faker.person.jobTitle(),
            bio: faker.person.bio(),
            avatarUrl: faker.image.avatarGitHub(),
            location: `${faker.location.city()}, ${faker.location.country()}`,
            company: faker.company.name(),
            websiteUrl: faker.datatype.boolean() ? faker.internet.url() : null,
            isOpenToWork: faker.datatype.boolean(),
          },
        },
        settings: { create: {} },
        socialLinks: {
          create: {
            github: `https://github.com/${username}`,
            twitter: faker.datatype.boolean() ? `https://twitter.com/${username}` : null,
          },
        },
        roles: { create: [{ roleId: roleIds.member }] },
      },
    });
    users.push(user);
  }

  return users;
}

async function seedSocialGraph(users: { id: string }[]) {
  for (const user of users) {
    const others = faker.helpers.arrayElements(
      users.filter((u) => u.id !== user.id),
      faker.number.int({ min: 2, max: 10 }),
    );
    for (const target of others) {
      await prisma.follow.upsert({
        where: { followerId_followingId: { followerId: user.id, followingId: target.id } },
        update: {},
        create: { followerId: user.id, followingId: target.id },
      });
    }
  }
}

async function seedBadgesForUsers(users: { id: string }[], badges: { id: string }[]) {
  for (const user of users) {
    const earned = faker.helpers.arrayElements(badges, faker.number.int({ min: 0, max: 3 }));
    for (const badge of earned) {
      await prisma.userBadge.upsert({
        where: { userId_badgeId: { userId: user.id, badgeId: badge.id } },
        update: {},
        create: { userId: user.id, badgeId: badge.id },
      });
      await prisma.xpHistory.create({
        data: { userId: user.id, amount: 10, reason: `Earned badge: ${badge.id}` },
      });
    }
  }
}

async function seedPosts(users: { id: string }[], topics: { id: string }[], tags: { id: string }[]) {
  const posts = [];
  for (const user of users) {
    for (let i = 0; i < POSTS_PER_USER; i++) {
      const type = faker.helpers.weightedArrayElement([
        { value: PostType.TEXT, weight: 6 },
        { value: PostType.CODE, weight: 2 },
        { value: PostType.LINK, weight: 1 },
        { value: PostType.IMAGE, weight: 1 },
      ]);

      const post = await prisma.post.create({
        data: {
          authorId: user.id,
          type,
          visibility: faker.helpers.weightedArrayElement([
            { value: PostVisibility.PUBLIC, weight: 8 },
            { value: PostVisibility.FOLLOWERS, weight: 2 },
          ]),
          content: type === PostType.CODE
            ? `\`\`\`ts\n${faker.hacker.phrase()}\nfunction ${faker.hacker.verb()}() {\n  return "${faker.hacker.noun()}";\n}\n\`\`\``
            : faker.lorem.paragraphs({ min: 1, max: 3 }),
          linkUrl: type === PostType.LINK ? faker.internet.url() : null,
          topicId: faker.helpers.arrayElement(topics).id,
          viewCount: faker.number.int({ min: 0, max: 5000 }),
          tags: {
            create: faker.helpers.arrayElements(tags, faker.number.int({ min: 1, max: 3 })).map((tag) => ({ tagId: tag.id })),
          },
        },
      });
      posts.push(post);
    }
  }
  return posts;
}

async function seedEngagement(users: { id: string }[], posts: { id: string; authorId: string }[]) {
  for (const post of posts) {
    const reactors = faker.helpers.arrayElements(
      users.filter((u) => u.id !== post.authorId),
      faker.number.int({ min: 0, max: 12 }),
    );
    for (const reactor of reactors) {
      await prisma.reaction.upsert({
        where: { userId_postId: { userId: reactor.id, postId: post.id } },
        update: {},
        create: {
          userId: reactor.id,
          postId: post.id,
          type: faker.helpers.arrayElement(Object.values(ReactionType)),
        },
      });
    }

    const commenters = faker.helpers.arrayElements(users, faker.number.int({ min: 0, max: 5 }));
    for (const commenter of commenters) {
      const comment = await prisma.comment.create({
        data: {
          postId: post.id,
          authorId: commenter.id,
          content: faker.lorem.sentences({ min: 1, max: 3 }),
        },
      });

      if (faker.datatype.boolean()) {
        await prisma.reply.create({
          data: {
            commentId: comment.id,
            authorId: faker.helpers.arrayElement(users).id,
            content: faker.lorem.sentence(),
          },
        });
      }
    }

    const savers = faker.helpers.arrayElements(users, faker.number.int({ min: 0, max: 4 }));
    for (const saver of savers) {
      await prisma.savedPost.upsert({
        where: { userId_postId: { userId: saver.id, postId: post.id } },
        update: {},
        create: { userId: saver.id, postId: post.id },
      });
    }
  }
}

async function seedCommunities(users: { id: string }[], topics: { id: string }[]) {
  const communityDefs = [
    { name: 'React Developers', description: 'Everything React, Next.js, and the ecosystem around it.' },
    { name: 'Rustaceans', description: 'A community for Rust developers of all levels.' },
    { name: 'DevOps Guild', description: 'CI/CD, Kubernetes, infrastructure-as-code, and SRE practices.' },
    { name: 'AI Builders', description: 'Building products with LLMs, embeddings, and ML pipelines.' },
  ];

  const communities = [];
  for (const def of communityDefs) {
    const owner = faker.helpers.arrayElement(users);
    const community = await prisma.community.upsert({
      where: { slug: slugify(def.name) },
      update: {},
      create: {
        name: def.name,
        slug: slugify(def.name),
        description: def.description,
        ownerId: owner.id,
        topicId: faker.helpers.arrayElement(topics).id,
        isPrivate: false,
        members: {
          create: [
            { userId: owner.id, role: CommunityRole.OWNER },
            ...faker.helpers.arrayElements(users.filter((u) => u.id !== owner.id), faker.number.int({ min: 5, max: 12 })).map((u) => ({
              userId: u.id,
              role: CommunityRole.MEMBER,
            })),
          ],
        },
      },
    });

    const memberCount = await prisma.communityMember.count({ where: { communityId: community.id } });
    await prisma.community.update({ where: { id: community.id }, data: { memberCount } });

    communities.push(community);
  }

  return communities;
}

async function seedArticlesAndSnippets(users: { id: string }[], topics: { id: string }[], tags: { id: string }[]) {
  for (let i = 0; i < 10; i++) {
    const author = faker.helpers.arrayElement(users);
    const title = faker.company.catchPhrase();
    await prisma.article.create({
      data: {
        authorId: author.id,
        title,
        slug: `${slugify(title)}-${faker.string.alphanumeric(5).toLowerCase()}`,
        excerpt: faker.lorem.sentence(),
        content: faker.lorem.paragraphs({ min: 4, max: 8 }),
        topicId: faker.helpers.arrayElement(topics).id,
        readTimeMinutes: faker.number.int({ min: 3, max: 15 }),
        isPublished: true,
        publishedAt: faker.date.recent({ days: 90 }),
        viewCount: faker.number.int({ min: 10, max: 10000 }),
        tags: {
          create: faker.helpers.arrayElements(tags, faker.number.int({ min: 1, max: 4 })).map((tag) => ({ tagId: tag.id })),
        },
      },
    });
  }

  const languages = ['typescript', 'python', 'rust', 'go', 'sql'];
  for (let i = 0; i < 15; i++) {
    const author = faker.helpers.arrayElement(users);
    await prisma.snippet.create({
      data: {
        authorId: author.id,
        title: faker.hacker.phrase(),
        description: faker.lorem.sentence(),
        code: `// ${faker.hacker.phrase()}\n${faker.lorem.lines(3)}`,
        language: faker.helpers.arrayElement(languages),
        isPublic: true,
        viewCount: faker.number.int({ min: 0, max: 2000 }),
      },
    });
  }
}

async function seedQA(users: { id: string }[], topics: { id: string }[], tags: { id: string }[]) {
  for (let i = 0; i < 12; i++) {
    const author = faker.helpers.arrayElement(users);
    const title = `How do I ${faker.hacker.verb()} a ${faker.hacker.noun()} in production?`;
    const question = await prisma.question.create({
      data: {
        authorId: author.id,
        title,
        slug: `${slugify(title)}-${faker.string.alphanumeric(5).toLowerCase()}`,
        body: faker.lorem.paragraphs({ min: 2, max: 4 }),
        topicId: faker.helpers.arrayElement(topics).id,
        viewCount: faker.number.int({ min: 5, max: 3000 }),
        tags: {
          create: faker.helpers.arrayElements(tags, faker.number.int({ min: 1, max: 3 })).map((tag) => ({ tagId: tag.id })),
        },
      },
    });

    const answerers = faker.helpers.arrayElements(users.filter((u) => u.id !== author.id), faker.number.int({ min: 1, max: 4 }));
    let acceptedAnswerId: string | null = null;
    for (const [idx, answerer] of answerers.entries()) {
      const answer = await prisma.answer.create({
        data: {
          questionId: question.id,
          authorId: answerer.id,
          body: faker.lorem.paragraphs({ min: 1, max: 3 }),
          isAccepted: idx === 0,
        },
      });
      if (idx === 0) acceptedAnswerId = answer.id;

      const voters = faker.helpers.arrayElements(users, faker.number.int({ min: 0, max: 6 }));
      for (const voter of voters) {
        await prisma.vote.upsert({
          where: { userId_answerId: { userId: voter.id, answerId: answer.id } },
          update: {},
          create: { userId: voter.id, answerId: answer.id, type: faker.helpers.weightedArrayElement([{ value: VoteType.UP, weight: 4 }, { value: VoteType.DOWN, weight: 1 }]) },
        });
      }
    }

    if (acceptedAnswerId) {
      await prisma.question.update({
        where: { id: question.id },
        data: { isResolved: true, acceptedAnswerId },
      });
    }
  }
}

async function seedPortfoliosAndProjects(users: { id: string }[]) {
  for (const user of faker.helpers.arrayElements(users, Math.min(15, users.length))) {
    const portfolio = await prisma.portfolio.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        headline: faker.person.jobTitle(),
        summary: faker.lorem.paragraph(),
        isPublic: true,
      },
    });

    const projectCount = faker.number.int({ min: 1, max: 4 });
    for (let i = 0; i < projectCount; i++) {
      const name = faker.commerce.productName();
      const project = await prisma.project.create({
        data: {
          ownerId: user.id,
          portfolioId: portfolio.id,
          name,
          slug: `${slugify(name)}-${faker.string.alphanumeric(5).toLowerCase()}`,
          description: faker.lorem.sentences(2),
          thumbnailUrl: faker.image.urlPicsumPhotos(),
          liveUrl: faker.datatype.boolean() ? faker.internet.url() : null,
          isFeatured: faker.datatype.boolean(),
          startedAt: faker.date.past({ years: 3 }),
        },
      });

      await prisma.repository.create({
        data: {
          projectId: project.id,
          fullName: `${user.id.slice(0, 6)}/${slugify(name)}`,
          url: `https://github.com/example/${slugify(name)}`,
          language: faker.helpers.arrayElement(['TypeScript', 'Python', 'Go', 'Rust', 'Java']),
          stars: faker.number.int({ min: 0, max: 3000 }),
          forks: faker.number.int({ min: 0, max: 400 }),
        },
      });
    }

    await prisma.experience.create({
      data: {
        userId: user.id,
        title: faker.person.jobTitle(),
        companyName: faker.company.name(),
        employmentType: faker.helpers.arrayElement(Object.values(JobType)),
        location: faker.location.city(),
        isCurrent: true,
        startDate: faker.date.past({ years: 2 }),
      },
    });

    await prisma.education.create({
      data: {
        userId: user.id,
        school: faker.company.name() + ' University',
        degree: faker.helpers.arrayElement(['B.Sc. Computer Science', 'M.Sc. Software Engineering', 'B.Eng. Information Technology']),
        startDate: faker.date.past({ years: 8 }),
        endDate: faker.date.past({ years: 4 }),
      },
    });
  }
}

async function seedJobs(users: { id: string }[]) {
  const companyDefs = ['NimbusCloud', 'PixelForge', 'DataWeave', 'QuantumStack', 'GreenByte'];
  for (const name of companyDefs) {
    const owner = faker.helpers.arrayElement(users);
    const company = await prisma.company.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: {
        ownerId: owner.id,
        name,
        slug: slugify(name),
        logoUrl: faker.image.urlLoremFlickr({ category: 'business' }),
        website: faker.internet.url(),
        description: faker.company.catchPhrase(),
        industry: faker.helpers.arrayElement(['SaaS', 'Fintech', 'Healthtech', 'E-commerce', 'Gaming']),
        size: faker.helpers.arrayElement(['1-10', '11-50', '51-200', '201-500', '500+']),
        location: faker.location.city(),
      },
    });

    const jobCount = faker.number.int({ min: 1, max: 3 });
    for (let i = 0; i < jobCount; i++) {
      const title = faker.person.jobTitle();
      const job = await prisma.job.create({
        data: {
          companyId: company.id,
          title,
          slug: `${slugify(title)}-${faker.string.alphanumeric(5).toLowerCase()}`,
          description: faker.lorem.paragraphs({ min: 2, max: 4 }),
          type: faker.helpers.arrayElement(Object.values(JobType)),
          location: faker.location.city(),
          isRemote: faker.datatype.boolean(),
          salaryMin: faker.number.int({ min: 60, max: 100 }) * 1000,
          salaryMax: faker.number.int({ min: 110, max: 220 }) * 1000,
        },
      });

      const applicants = faker.helpers.arrayElements(users, faker.number.int({ min: 0, max: 5 }));
      for (const applicant of applicants) {
        await prisma.application.upsert({
          where: { jobId_applicantId: { jobId: job.id, applicantId: applicant.id } },
          update: {},
          create: { jobId: job.id, applicantId: applicant.id },
        });
      }
    }
  }
}

async function seedConversations(users: { id: string }[]) {
  for (let i = 0; i < 6; i++) {
    const [a, b] = faker.helpers.arrayElements(users, 2);
    const conversation = await prisma.conversation.create({
      data: {
        creatorId: a.id,
        type: 'DIRECT',
        participants: {
          create: [
            { userId: a.id, role: 'OWNER' },
            { userId: b.id, role: 'MEMBER' },
          ],
        },
      },
    });

    const messageCount = faker.number.int({ min: 2, max: 8 });
    for (let m = 0; m < messageCount; m++) {
      await prisma.message.create({
        data: {
          conversationId: conversation.id,
          senderId: faker.helpers.arrayElement([a.id, b.id]),
          content: faker.lorem.sentence(),
        },
      });
    }

    await prisma.conversation.update({
      where: { id: conversation.id },
      data: { lastMessageAt: new Date() },
    });
  }
}

async function seedFeatureFlags() {
  const flagDefs = [
    { key: 'ai-assistant', description: 'Enable the AI coding assistant', isEnabled: true, rolloutPercentage: 100 },
    { key: 'new-feed-algorithm', description: 'Ranked feed powered by engagement score', isEnabled: true, rolloutPercentage: 50 },
    { key: 'video-posts', description: 'Allow uploading video posts', isEnabled: false, rolloutPercentage: 0 },
    { key: 'communities-v2', description: 'Redesigned community spaces', isEnabled: true, rolloutPercentage: 25 },
  ];
  for (const def of flagDefs) {
    await prisma.featureFlag.upsert({ where: { key: def.key }, update: {}, create: def });
  }
}

async function main() {
  console.log('Seeding DevSpace database...');

  const roleIds = await seedRolesAndPermissions();
  const levels = await seedLevels();
  const badges = await seedBadges();
  const { topics, tags } = await seedTopicsAndTags();
  await seedFeatureFlags();

  const users = await seedUsers(roleIds, levels);
  console.log(`Created ${users.length} users.`);

  await seedSocialGraph(users);
  await seedBadgesForUsers(users, badges);

  const posts = await seedPosts(users, topics, tags);
  console.log(`Created ${posts.length} posts.`);
  await seedEngagement(users, posts);

  const communities = await seedCommunities(users, topics);
  console.log(`Created ${communities.length} communities.`);

  await seedArticlesAndSnippets(users, topics, tags);
  await seedQA(users, topics, tags);
  await seedPortfoliosAndProjects(users);
  await seedJobs(users);
  await seedConversations(users);

  console.log('Seed complete.');
  console.log(`All seeded users share the password: ${SEED_PASSWORD}`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
