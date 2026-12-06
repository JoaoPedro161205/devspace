import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';
import { PaginationDto } from '../../../common/dto/pagination.dto';

export class QueryFeedDto extends PaginationDto {
  @ApiPropertyOptional({ enum: ['following', 'discover'], default: 'following' })
  @IsOptional()
  @IsIn(['following', 'discover'])
  type?: 'following' | 'discover' = 'following';
}
