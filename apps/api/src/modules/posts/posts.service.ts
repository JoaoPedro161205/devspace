import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { RabbitMqService } from '../../common/infrastructure/rabbitmq/rabbitmq.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { QueryPostsDto } from './dto/query-posts.dto';
import { PaginatedResponseDto } from '../../common/dto/api-response.dto';

const AUTHOR_SELECT = {
  id: true,
  username: true,
  profile: { select: { displayName: true, avatarUrl: true } },
} as const;

@Injectable()
export class PostsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rabbitMqService: RabbitMqService,
  ) {}

  async create(authorId: string, dto: CreatePostDto) {
    const post = await this.prisma.post.create({
      data: {
        authorId,
        content: dto.content,
        linkUrl: dto.linkUrl,
      },
      include: { author: { select: AUTHOR_SELECT }, _count: { select: { likes: true, comments: true } } },
    });

    await this.rabbitMqService.publish('post.created', { postId: post.id, authorId });
    return post;
  }

  async findAll(query: QueryPostsDto) {
    const where = query.username
      ? { author: { username: query.username }, deletedAt: null }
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

    return new PaginatedResponseDto(items, query.page ?? 1, query.limit ?? 20, total);
  }

  async findOne(id: string) {
    const post = await this.prisma.post.findFirst({
      where: { id, deletedAt: null },
      include: { author: { select: AUTHOR_SELECT }, _count: { select: { likes: true, comments: true } } },
    });

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    await this.prisma.post.update({ where: { id }, data: { viewCount: { increment: 1 } } });

    return post;
  }

  async update(id: string, userId: string, dto: UpdatePostDto) {
    await this.assertOwnership(id, userId);

    return this.prisma.post.update({
      where: { id },
      data: { ...dto, isEdited: true, editedAt: new Date() },
      include: { author: { select: AUTHOR_SELECT } },
    });
  }

  async remove(id: string, userId: string) {
    await this.assertOwnership(id, userId);
    await this.prisma.post.update({ where: { id }, data: { deletedAt: new Date() } });
    return { message: 'Post deleted successfully' };
  }

  async getReactionsSummary(postId: string) {
    const [likeCount, commentCount] = await Promise.all([
      this.prisma.like.count({ where: { postId } }),
      this.prisma.comment.count({ where: { postId } }),
    ]);

    return { postId, likeCount, commentCount };
  }

  private async assertOwnership(postId: string, userId: string): Promise<void> {
    const post = await this.prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    if (post.authorId !== userId) {
      throw new ForbiddenException('You do not have permission to modify this post');
    }
  }
}
