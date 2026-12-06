import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import { RabbitMqService } from '../../common/infrastructure/rabbitmq/rabbitmq.service';

@Injectable()
export class FollowersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly rabbitMqService: RabbitMqService,
  ) {}

  async follow(followerId: string, followingUsername: string) {
    const target = await this.prisma.user.findUnique({ where: { username: followingUsername } });
    if (!target) {
      throw new NotFoundException('User not found');
    }
    if (target.id === followerId) {
      throw new BadRequestException('You cannot follow yourself');
    }

    const follow = await this.prisma.follow.upsert({
      where: { followerId_followingId: { followerId, followingId: target.id } },
      create: { followerId, followingId: target.id },
      update: {},
    });

    await this.rabbitMqService.publish('user.followed', { followerId, followingId: target.id });
    return follow;
  }

  async unfollow(followerId: string, followingUsername: string) {
    const target = await this.prisma.user.findUnique({ where: { username: followingUsername } });
    if (!target) {
      throw new NotFoundException('User not found');
    }

    await this.prisma.follow.deleteMany({ where: { followerId, followingId: target.id } });
    return { message: 'Unfollowed successfully' };
  }

  async getStats(username: string) {
    const user = await this.prisma.user.findUnique({ where: { username } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const [followersCount, followingCount] = await Promise.all([
      this.prisma.follow.count({ where: { followingId: user.id } }),
      this.prisma.follow.count({ where: { followerId: user.id } }),
    ]);

    return { username, followersCount, followingCount };
  }

  async isFollowing(followerId: string, followingUsername: string) {
    const target = await this.prisma.user.findUnique({ where: { username: followingUsername } });
    if (!target) {
      throw new NotFoundException('User not found');
    }

    const follow = await this.prisma.follow.findUnique({
      where: { followerId_followingId: { followerId, followingId: target.id } },
    });

    return { isFollowing: Boolean(follow) };
  }
}
