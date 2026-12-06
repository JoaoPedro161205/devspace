import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ArticlesService } from './articles.service';

@ApiTags('articles')
@ApiBearerAuth('access-token')
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Get()
  @ApiOperation({ summary: 'List articles' })
  findAll() {
    return this.articlesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an article by id' })
  findOne(@Param('id') id: string) {
    return this.articlesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create an article' })
  create(@Body() dto: Record<string, unknown>) {
    return this.articlesService.create(dto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an article' })
  update(@Param('id') id: string, @Body() dto: Record<string, unknown>) {
    return this.articlesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an article' })
  remove(@Param('id') id: string) {
    return this.articlesService.remove(id);
  }
}
