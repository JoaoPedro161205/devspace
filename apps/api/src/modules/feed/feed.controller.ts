import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { FeedService } from './feed.service';
import { QueryFeedDto } from './dto/query-feed.dto';

@ApiTags('feed')
@ApiBearerAuth('access-token')
@Controller('feed')
export class FeedController {
  constructor(private readonly feedService: FeedService) {}

  @Get()
  @ApiOperation({ summary: 'Get the combined feed (following or discover) for the current user' })
  getFeed(@CurrentUser() user: CurrentUserPayload, @Query() query: QueryFeedDto) {
    return this.feedService.getFeed(user.userId, query);
  }
}
