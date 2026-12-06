import { ApiProperty } from '@nestjs/swagger';

export class SuccessResponseDto {
  @ApiProperty({ example: true })
  success: boolean = true;

  @ApiProperty({ example: 'Operation completed successfully' })
  message: string;

  constructor(message = 'Operation completed successfully') {
    this.message = message;
  }
}
