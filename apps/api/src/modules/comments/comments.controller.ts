import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@ApiTags('comments')
@ApiBearerAuth('access-token')
@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post('posts/:postId/comments')
  @ApiOperation({ summary: 'Add a comment to a post' })
  create(
    @Param('postId') postId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateCommentDto,
  ) {
    return this.commentsService.create(postId, user.userId, dto);
  }

  @Get('posts/:postId/comments')
  @ApiOperation({ summary: 'List comments for a post' })
  findByPost(@Param('postId') postId: string, @Query() pagination: PaginationDto) {
    return this.commentsService.findByPost(postId, pagination);
  }

  @Patch('comments/:id')
  @ApiOperation({ summary: 'Update a comment (author only)' })
  update(
    @Param('id') id: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: UpdateCommentDto,
  ) {
    return this.commentsService.update(id, user.userId, dto);
  }

  @Delete('comments/:id')
  @ApiOperation({ summary: 'Delete a comment (author only)' })
  remove(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
    return this.commentsService.remove(id, user.userId);
  }
}
