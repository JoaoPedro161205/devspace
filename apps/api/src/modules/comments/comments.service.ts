import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { RabbitMqService } from '../../common/infrastructure/rabbitmq/rabbitmq.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../../common/dto/api-response.dto';

const AUTHOR_SELECT = {
  id: true,
  username: true,
  profile: { select: { displayName: true, avatarUrl: true } },
} as const;

@Injectable()
export class CommentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rabbitMqService: RabbitMqService,
  ) {}

  async create(postId: string, authorId: string, dto: CreateCommentDto) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const comment = await this.prisma.comment.create({
      data: { postId, authorId, content: dto.content },
      include: { author: { select: AUTHOR_SELECT } },
    });

    await this.rabbitMqService.publish('comment.created', { commentId: comment.id, postId, authorId });
    return comment;
  }

  async findByPost(postId: string, pagination: PaginationDto) {
    const where = { postId, deletedAt: null };
    const [items, total] = await Promise.all([
      this.prisma.comment.findMany({
        where,
        skip: pagination.skip,
        take: pagination.limit,
        orderBy: { createdAt: 'asc' },
        include: { author: { select: AUTHOR_SELECT } },
      }),
      this.prisma.comment.count({ where }),
    ]);

    return new PaginatedResponseDto(items, pagination.page ?? 1, pagination.limit ?? 20, total);
  }

  async update(id: string, userId: string, dto: UpdateCommentDto) {
    await this.assertOwnership(id, userId);
    return this.prisma.comment.update({
      where: { id },
      data: { ...dto, isEdited: true },
      include: { author: { select: AUTHOR_SELECT } },
    });
  }

  async remove(id: string, userId: string) {
    await this.assertOwnership(id, userId);
    await this.prisma.comment.update({ where: { id }, data: { deletedAt: new Date() } });
    return { message: 'Comment deleted successfully' };
  }

  private async assertOwnership(commentId: string, userId: string): Promise<void> {
    const comment = await this.prisma.comment.findUnique({ where: { id: commentId } });
    if (!comment) {
      throw new NotFoundException('Comment not found');
    }
    if (comment.authorId !== userId) {
      throw new ForbiddenException('You do not have permission to modify this comment');
    }
  }
}
