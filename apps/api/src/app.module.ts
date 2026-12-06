import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import configuration from './config/configuration';
import { PrismaModule } from './common/database/prisma.module';
import { RedisModule } from './common/infrastructure/redis/redis.module';
import { RabbitMqModule } from './common/infrastructure/rabbitmq/rabbitmq.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PostsModule } from './modules/posts/posts.module';
import { CommentsModule } from './modules/comments/comments.module';
import { LikesModule } from './modules/likes/likes.module';
import { FollowersModule } from './modules/followers/followers.module';
import { FeedModule } from './modules/feed/feed.module';
import { CommunitiesModule } from './modules/communities/communities.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { ArticlesModule } from './modules/articles/articles.module';
import { QuestionsModule } from './modules/questions/questions.module';
import { ChatModule } from './modules/chat/chat.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { SearchModule } from './modules/search/search.module';
import { AiModule } from './modules/ai/ai.module';
import { MediaModule } from './modules/media/media.module';
import { AdminModule } from './modules/admin/admin.module';
import { GamificationModule } from './modules/gamification/gamification.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { EventsModule } from './modules/events/events.module';
import { BookmarksModule } from './modules/bookmarks/bookmarks.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),

    // Infrastructure (global modules)
    PrismaModule,
    RedisModule,
    RabbitMqModule,

    // Domain modules
    AuthModule,
    UsersModule,
    PostsModule,
    CommentsModule,
    LikesModule,
    FollowersModule,
    FeedModule,
    CommunitiesModule,
    ProjectsModule,
    ArticlesModule,
    QuestionsModule,
    ChatModule,
    NotificationsModule,
    SearchModule,
    AiModule,
    MediaModule,
    AdminModule,
    GamificationModule,
    JobsModule,
    EventsModule,
    BookmarksModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}
