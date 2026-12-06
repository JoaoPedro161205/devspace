import { Body, Controller, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AiService } from './ai.service';

@ApiTags('ai')
@ApiBearerAuth('access-token')
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('summarize')
  @ApiOperation({ summary: 'Summarize text content using AI (stub)' })
  summarize(@Body('text') text: string) {
    return this.aiService.summarize(text);
  }

  @Post('suggest-reply')
  @ApiOperation({ summary: 'Suggest a reply for a given context using AI (stub)' })
  suggestReply(@Body('context') context: string) {
    return this.aiService.suggestReply(context);
  }

  @Post('review-code')
  @ApiOperation({ summary: 'Review a code snippet using AI (stub)' })
  reviewCode(@Body('snippet') snippet: string) {
    return this.aiService.reviewCode(snippet);
  }
}
