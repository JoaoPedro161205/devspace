import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class QueryPostsDto extends PaginationDto {
  @ApiPropertyOptional({ description: 'Filter posts by author username' })
  @IsOptional()
  @IsString()
  username?: string;
}
