import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../common/database/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { PaginatedResponseDto } from '../../common/dto/api-response.dto';

const PUBLIC_USER_INCLUDE = {
  profile: {
    select: { displayName: true, headline: true, bio: true, avatarUrl: true, isOpenToWork: true },
  },
} as const;

const PUBLIC_USER_SELECT = {
  id: true,
  username: true,
  createdAt: true,
  ...PUBLIC_USER_INCLUDE,
} as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        ...PUBLIC_USER_SELECT,
        email: true,
        isEmailVerified: true,
        isTwoFactorEnabled: true,
        roles: { select: { role: { select: { name: true } } } },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.flattenUser(user);
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        profile: {
          upsert: {
            create: { displayName: dto.displayName ?? 'New User', bio: dto.bio, avatarUrl: dto.avatarUrl },
            update: { displayName: dto.displayName, bio: dto.bio, avatarUrl: dto.avatarUrl },
          },
        },
      },
      select: PUBLIC_USER_SELECT,
    });

    return this.flattenUser(user);
  }

  async getByUsername(username: string) {
    const user = await this.prisma.user.findUnique({
      where: { username },
      select: PUBLIC_USER_SELECT,
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.flattenUser(user);
  }

  async getFollowers(username: string, pagination: PaginationDto) {
    const user = await this.prisma.user.findUnique({ where: { username } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const [items, total] = await Promise.all([
      this.prisma.follow.findMany({
        where: { followingId: user.id },
        skip: pagination.skip,
        take: pagination.limit,
        include: { follower: { select: PUBLIC_USER_SELECT } },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.follow.count({ where: { followingId: user.id } }),
    ]);

    return new PaginatedResponseDto(
      items.map(
        (item: Prisma.FollowGetPayload<{ include: { follower: { select: typeof PUBLIC_USER_SELECT } } }>) =>
          this.flattenUser(item.follower),
      ),
      pagination.page ?? 1,
      pagination.limit ?? 20,
      total,
    );
  }

  async getFollowing(username: string, pagination: PaginationDto) {
    const user = await this.prisma.user.findUnique({ where: { username } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const [items, total] = await Promise.all([
      this.prisma.follow.findMany({
        where: { followerId: user.id },
        skip: pagination.skip,
        take: pagination.limit,
        include: { following: { select: PUBLIC_USER_SELECT } },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.follow.count({ where: { followerId: user.id } }),
    ]);

    return new PaginatedResponseDto(
      items.map(
        (item: Prisma.FollowGetPayload<{ include: { following: { select: typeof PUBLIC_USER_SELECT } } }>) =>
          this.flattenUser(item.following),
      ),
      pagination.page ?? 1,
      pagination.limit ?? 20,
      total,
    );
  }

  private flattenUser<T extends { profile?: { displayName?: string; bio?: string | null; avatarUrl?: string | null; headline?: string | null; isOpenToWork?: boolean } | null; roles?: { role: { name: string } }[] }>(
    user: T,
  ) {
    const { profile, roles, ...rest } = user as any;
    return {
      ...rest,
      displayName: profile?.displayName ?? null,
      bio: profile?.bio ?? null,
      avatarUrl: profile?.avatarUrl ?? null,
      headline: profile?.headline ?? null,
      isOpenToWork: profile?.isOpenToWork ?? false,
      ...(roles ? { roles: roles.map((r: { role: { name: string } }) => r.role.name) } : {}),
    };
  }
}
