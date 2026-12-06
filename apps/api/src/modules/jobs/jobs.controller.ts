import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { JobsService } from './jobs.service';

@ApiTags('jobs')
@ApiBearerAuth('access-token')
@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get()
  @ApiOperation({ summary: 'List job postings' })
  findAll() {
    return this.jobsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a job posting by id' })
  findOne(@Param('id') id: string) {
    return this.jobsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a job posting' })
  create(@Body() dto: Record<string, unknown>) {
    return this.jobsService.create(dto);
  }

  @Post(':id/apply')
  @ApiOperation({ summary: 'Apply to a job posting' })
  apply(@Param('id') id: string, @CurrentUser() user: CurrentUserPayload) {
    return this.jobsService.apply(id, user.userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a job posting' })
  remove(@Param('id') id: string) {
    return this.jobsService.remove(id);
  }
}
