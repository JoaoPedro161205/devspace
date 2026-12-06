import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { FollowersService } from './followers.service';

@ApiTags('followers')
@ApiBearerAuth('access-token')
@Controller('followers')
export class FollowersController {
  constructor(private readonly followersService: FollowersService) {}

  @Post(':username')
  @ApiOperation({ summary: 'Follow a user by username' })
  follow(@Param('username') username: string, @CurrentUser() user: CurrentUserPayload) {
    return this.followersService.follow(user.userId, username);
  }

  @Delete(':username')
  @ApiOperation({ summary: 'Unfollow a user by username' })
  unfollow(@Param('username') username: string, @CurrentUser() user: CurrentUserPayload) {
    return this.followersService.unfollow(user.userId, username);
  }

  @Get(':username/stats')
  @ApiOperation({ summary: 'Get follower/following counts for a user' })
  getStats(@Param('username') username: string) {
    return this.followersService.getStats(username);
  }

  @Get(':username/is-following')
  @ApiOperation({ summary: 'Check if current user follows the given user' })
  isFollowing(@Param('username') username: string, @CurrentUser() user: CurrentUserPayload) {
    return this.followersService.isFollowing(user.userId, username);
  }
}
