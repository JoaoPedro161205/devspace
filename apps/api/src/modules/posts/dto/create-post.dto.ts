import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'Just shipped a new feature using NestJS + Prisma!' })
  @IsString()
  @MaxLength(3000)
  content: string;

  @ApiPropertyOptional({ example: 'https://example.com/cool-article' })
  @IsOptional()
  @IsUrl()
  linkUrl?: string;
}
