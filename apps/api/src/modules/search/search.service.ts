import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';

/**
 * Scaffold global search service (users, posts, articles, projects, questions, communities).
 * Currently performs a basic Prisma query across users/posts; can be swapped for a
 * dedicated search engine (e.g. Meilisearch/Elasticsearch) behind the same interface.
 */
@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async searchAll(query: string) {
    if (!query?.trim()) {
      return { success: true, message: 'Empty query', results: { users: [], posts: [] } };
    }

    const [users, posts] = await Promise.all([
      this.prisma.user.findMany({
        where: {
          OR: [
            { username: { contains: query, mode: 'insensitive' } },
            { profile: { displayName: { contains: query, mode: 'insensitive' } } },
          ],
        },
        select: {
          id: true,
          username: true,
          profile: { select: { displayName: true, avatarUrl: true } },
        },
        take: 10,
      }),
      this.prisma.post.findMany({
        where: { content: { contains: query, mode: 'insensitive' }, deletedAt: null },
        take: 10,
      }),
    ]);

    return { success: true, results: { users, posts } };
  }
}
