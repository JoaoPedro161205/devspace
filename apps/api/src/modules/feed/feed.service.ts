import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { RedisService } from '../../common/infrastructure/redis/redis.service';
import { QueryFeedDto } from './dto/query-feed.dto';
import { PaginatedResponseDto } from '../../common/dto/api-response.dto';

const AUTHOR_SELECT = {
  id: true,
  username: true,
  profile: { select: { displayName: true, avatarUrl: true } },
} as const;

const FEED_CACHE_TTL_SECONDS = 30;

/**
 * Aggregates content from posts (and, as those modules mature, articles/projects/questions)
 * into a single ranked/chronological feed. Uses Redis for short-lived caching of hot feeds.
 */
@Injectable()
export class FeedService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redisService: RedisService,
  ) {}

  async getFeed(userId: string, query: QueryFeedDto) {
    const cacheKey = `feed:${userId}:${query.type}:${query.page}:${query.limit}`;
    const cached = await this.redisService.get<PaginatedResponseDto<unknown>>(cacheKey);
    if (cached) {
      return cached;
    }

    const where =
      query.type === 'following'
        ? { deletedAt: null, author: { followers: { some: { followerId: userId } } } }
        : { deletedAt: null };

    const [items, total] = await Promise.all([
      this.prisma.post.findMany({
        where,
        skip: query.skip,
        take: query.limit,
        orderBy: { createdAt: 'desc' },
        include: { author: { select: AUTHOR_SELECT }, _count: { select: { likes: true, comments: true } } },
      }),
      this.prisma.post.count({ where }),
    ]);

    const response = this.buildResponse(items, query, total);
    await this.redisService.set(cacheKey, response, FEED_CACHE_TTL_SECONDS);
    return response;
  }

  private buildResponse(items: unknown[], query: QueryFeedDto, total: number): PaginatedResponseDto<unknown> {
    return new PaginatedResponseDto(items, query.page ?? 1, query.limit ?? 20, total);
  }
}
