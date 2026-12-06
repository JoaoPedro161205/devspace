import { Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { BookmarksService } from './bookmarks.service';

@ApiTags('bookmarks')
@ApiBearerAuth('access-token')
@Controller('bookmarks')
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}

  @Get()
  @ApiOperation({ summary: 'List bookmarked posts for the current user' })
  findAll(@CurrentUser() user: CurrentUserPayload, @Query() pagination: PaginationDto) {
    return this.bookmarksService.findAll(user.userId, pagination);
  }

  @Post(':postId')
  @ApiOperation({ summary: 'Bookmark a post' })
  add(@Param('postId') postId: string, @CurrentUser() user: CurrentUserPayload) {
    return this.bookmarksService.add(user.userId, postId);
  }

  @Delete(':postId')
  @ApiOperation({ summary: 'Remove a bookmark' })
  remove(@Param('postId') postId: string, @CurrentUser() user: CurrentUserPayload) {
    return this.bookmarksService.remove(user.userId, postId);
  }
}
