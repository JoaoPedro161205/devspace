import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'Great work, congrats on shipping!' })
  @IsString()
  @MaxLength(1000)
  content: string;
}
