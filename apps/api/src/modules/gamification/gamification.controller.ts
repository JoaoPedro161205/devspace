import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { GamificationService } from './gamification.service';

@ApiTags('gamification')
@ApiBearerAuth('access-token')
@Controller('gamification')
export class GamificationController {
  constructor(private readonly gamificationService: GamificationService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get gamification profile (XP, level, badges) for current user' })
  getProfile(@CurrentUser() user: CurrentUserPayload) {
    return this.gamificationService.getProfile(user.userId);
  }

  @Get('leaderboard')
  @ApiOperation({ summary: 'Get the global leaderboard' })
  getLeaderboard() {
    return this.gamificationService.getLeaderboard();
  }

  @Post('award')
  @ApiOperation({ summary: 'Award XP to a user for a given reason (internal/stub)' })
  awardXp(@Body() body: { userId: string; amount: number; reason: string }) {
    return this.gamificationService.awardXp(body.userId, body.amount, body.reason);
  }
}
