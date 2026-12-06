import { ApiProperty } from '@nestjs/swagger';

export class Enable2faResponseDto {
  @ApiProperty({ description: 'Base32 secret to be stored by the authenticator app' })
  secret: string;

  @ApiProperty({ description: 'Data URL (base64 PNG) of the QR code to scan' })
  qrCodeDataUrl: string;

  @ApiProperty({ description: 'otpauth:// URI used to generate the QR code' })
  otpAuthUrl: string;
}
