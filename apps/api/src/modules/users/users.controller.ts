import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@ApiTags('users')
@ApiBearerAuth('access-token')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get the current authenticated user profile' })
  getMe(@CurrentUser() user: CurrentUserPayload) {
    return this.usersService.getProfile(user.userId);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update the current authenticated user profile' })
  updateMe(@CurrentUser() user: CurrentUserPayload, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateProfile(user.userId, dto);
  }

  @Get(':username')
  @ApiOperation({ summary: 'Get a public user profile by username' })
  getByUsername(@Param('username') username: string) {
    return this.usersService.getByUsername(username);
  }

  @Get(':username/followers')
  @ApiOperation({ summary: 'List followers of a user' })
  getFollowers(@Param('username') username: string, @Query() pagination: PaginationDto) {
    return this.usersService.getFollowers(username, pagination);
  }

  @Get(':username/following')
  @ApiOperation({ summary: 'List users a given user is following' })
  getFollowing(@Param('username') username: string, @Query() pagination: PaginationDto) {
    return this.usersService.getFollowing(username, pagination);
  }
}
