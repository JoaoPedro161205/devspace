import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { CommunitiesService } from './communities.service';

@ApiTags('communities')
@ApiBearerAuth('access-token')
@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  @ApiOperation({ summary: 'List communities' })
  findAll() {
    return this.communitiesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a community by id' })
  findOne(@Param('id') id: string) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a community' })
  create(@Body() dto: Record<string, unknown>) {
    return this.communitiesService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a community' })
  update(@Param('id') id: string, @Body() dto: Record<string, unknown>) {
    return this.communitiesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a community' })
  remove(@Param('id') id: string) {
    return this.communitiesService.remove(id);
  }

  @Post(':id/join')
  @ApiOperation({ summary: 'Join a community' })
  join(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
    return this.communitiesService.join(id, user.userId);
  }

  @Post(':id/leave')
  @ApiOperation({ summary: 'Leave a community' })
  leave(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
    return this.communitiesService.leave(id, user.userId);
  }
}
