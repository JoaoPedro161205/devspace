import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../common/database/prisma.service';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../../common/dto/api-response.dto';

type SavedPostWithPost = Prisma.SavedPostGetPayload<{ include: { post: true } }>;

/**
 * Bookmarking of posts is backed by the `SavedPost` model in the Prisma schema
 * (the `Bookmark` model covers articles/questions/snippets instead).
 */
@Injectable()
export class BookmarksService {
  constructor(private readonly prisma: PrismaService) {}

  async add(userId: string, postId: string) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return this.prisma.savedPost.upsert({
      where: { userId_postId: { userId, postId } },
      create: { userId, postId },
      update: {},
    });
  }

  async remove(userId: string, postId: string) {
    await this.prisma.savedPost.deleteMany({ where: { userId, postId } });
    return { message: 'Bookmark removed successfully' };
  }

  async findAll(userId: string, pagination: PaginationDto) {
    const [items, total] = await Promise.all([
      this.prisma.savedPost.findMany({
        where: { userId },
        skip: pagination.skip,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' },
        include: { post: true },
      }),
      this.prisma.savedPost.count({ where: { userId } }),
    ]);

    return new PaginatedResponseDto(
      items.map((item: SavedPostWithPost) => item.post),
      pagination.page ?? 1,
      pagination.limit ?? 20,
      total,
    );
  }
}
