import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { LikesService } from './likes.service';

@ApiTags('likes')
@ApiBearerAuth('access-token')
@Controller('posts/:postId/likes')
export class LikesController {
  constructor(private readonly likesService: LikesService) {}

  @Post()
  @ApiOperation({ summary: 'Like a post' })
  like(@Param('postId') postId: string, @CurrentUser() user: CurrentUserPayload) {
    return this.likesService.like(postId, user.userId);
  }

  @Delete()
  @ApiOperation({ summary: 'Unlike a post' })
  unlike(@Param('postId') postId: string, @CurrentUser() user: CurrentUserPayload) {
    return this.likesService.unlike(postId, user.userId);
  }

  @Get('count')
  @ApiOperation({ summary: 'Get like count for a post' })
  count(@Param('postId') postId: string) {
    return this.likesService.countForPost(postId);
  }

  @Get('me')
  @ApiOperation({ summary: 'Check whether the current user liked a post' })
  hasLiked(@Param('postId') postId: string, @CurrentUser() user: CurrentUserPayload) {
    return this.likesService.hasLiked(postId, user.userId);
  }
}
