import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { QuestionsService } from './questions.service';

@ApiTags('questions')
@ApiBearerAuth('access-token')
@Controller('questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Get()
  @ApiOperation({ summary: 'List questions' })
  findAll() {
    return this.questionsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a question by id' })
  findOne(@Param('id') id: string) {
    return this.questionsService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Ask a question' })
  create(@Body() dto: Record<string, unknown>) {
    return this.questionsService.create(dto);
  }

  @Post(':id/answers')
  @ApiOperation({ summary: 'Answer a question' })
  answer(@Param('id') id: string, @Body() dto: Record<string, unknown>) {
    return this.questionsService.answer(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a question' })
  remove(@Param('id') id: string) {
    return this.questionsService.remove(id);
  }
}
