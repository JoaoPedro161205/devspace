import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { RabbitMqService } from '../../common/infrastructure/rabbitmq/rabbitmq.service';

@Injectable()
export class LikesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rabbitMqService: RabbitMqService,
  ) {}

  async like(postId: string, userId: string) {
    const post = await this.prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }

    const like = await this.prisma.like.upsert({
      where: { userId_postId: { userId, postId } },
      create: { postId, userId },
      update: {},
    });

    await this.rabbitMqService.publish('post.liked', { postId, userId });
    return like;
  }

  async unlike(postId: string, userId: string) {
    await this.prisma.like.deleteMany({ where: { postId, userId } });
    return { message: 'Post unliked successfully' };
  }

  async countForPost(postId: string) {
    const count = await this.prisma.like.count({ where: { postId } });
    return { postId, count };
  }

  async hasLiked(postId: string, userId: string) {
    const like = await this.prisma.like.findUnique({ where: { userId_postId: { userId, postId } } });
    return { postId, liked: Boolean(like) };
  }
}
