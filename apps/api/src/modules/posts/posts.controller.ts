import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { QueryPostsDto } from './dto/query-posts.dto';

@ApiTags('posts')
@ApiBearerAuth('access-token')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new post' })
  create(@CurrentUser() user: CurrentUserPayload, @Body() dto: CreatePostDto) {
    return this.postsService.create(user.userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List posts (optionally filtered by author username)' })
  findAll(@Query() query: QueryPostsDto) {
    return this.postsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single post by id' })
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @Get(':id/reactions')
  @ApiOperation({ summary: 'Get reactions summary (likes/comments count) for a post' })
  getReactions(@Param('id') id: string) {
    return this.postsService.getReactionsSummary(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a post (author only)' })
  update(
    @Param('id') id: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: UpdatePostDto,
  ) {
    return this.postsService.update(id, user.userId, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a post (author only)' })
  remove(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
    return this.postsService.remove(id, user.userId);
  }
}
