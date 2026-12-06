import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { Public } from '../../common/decorators/public.decorator';
import { CurrentUser, CurrentUserPayload } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RefreshTokenGuard } from '../../common/guards/refresh-token.guard';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { Verify2faDto } from './dto/verify-2fa.dto';
import { GithubAuthGuard } from './guards/github-auth.guard';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { OAuthProfile } from './strategies/github.strategy';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('register')
  @ApiOperation({ summary: 'Register a new user account' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Public()
  @Post('login')
  @ApiOperation({ summary: 'Login with email and password (+ optional 2FA code)' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @ApiBearerAuth('access-token')
  @Post('logout')
  @ApiOperation({ summary: 'Revoke the current (or all) refresh tokens' })
  logout(@CurrentUser() user: CurrentUserPayload, @Body() dto: Partial<RefreshTokenDto>) {
    return this.authService.logout(user.userId, dto.refreshToken).then(() => ({
      message: 'Logged out successfully',
    }));
  }

  @Public()
  @UseGuards(RefreshTokenGuard)
  @Post('refresh')
  @ApiOperation({ summary: 'Exchange a refresh token for a new access/refresh token pair' })
  refresh(@Req() req: Request) {
    const user = req.user as { refreshToken: string } & Record<string, unknown>;
    return this.authService.refreshTokens(user.refreshToken, user as any);
  }

  @Public()
  @Post('forgot-password')
  @ApiOperation({ summary: 'Request a password reset email' })
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto.email);
  }

  @Public()
  @Post('reset-password')
  @ApiOperation({ summary: 'Reset password using a valid reset token' })
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto.token, dto.newPassword);
  }

  @Public()
  @Post('verify-email')
  @ApiOperation({ summary: 'Verify email address using a verification token' })
  verifyEmail(@Body() dto: VerifyEmailDto) {
    return this.authService.verifyEmail(dto.token);
  }

  @ApiBearerAuth('access-token')
  @Post('2fa/generate')
  @ApiOperation({ summary: 'Generate a new 2FA secret and QR code for the current user' })
  generateTwoFactor(@CurrentUser() user: CurrentUserPayload) {
    return this.authService.generateTwoFactorSecret(user.userId, user.email);
  }

  @ApiBearerAuth('access-token')
  @Post('2fa/enable')
  @ApiOperation({ summary: 'Confirm and enable 2FA with a valid TOTP code' })
  enableTwoFactor(@CurrentUser() user: CurrentUserPayload, @Body() dto: Verify2faDto) {
    return this.authService.enableTwoFactor(user.userId, dto.code);
  }

  @ApiBearerAuth('access-token')
  @Post('2fa/disable')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Disable 2FA for the current user' })
  disableTwoFactor(@CurrentUser() user: CurrentUserPayload) {
    return this.authService.disableTwoFactor(user.userId);
  }

  @Public()
  @UseGuards(GithubAuthGuard)
  @Get('github')
  @ApiOperation({ summary: 'Start GitHub OAuth login flow' })
  githubLogin() {
    // Handled by GithubAuthGuard (redirects to GitHub)
  }

  @Public()
  @UseGuards(GithubAuthGuard)
  @Get('github/callback')
  @ApiOperation({ summary: 'GitHub OAuth callback' })
  async githubCallback(@Req() req: Request, @Res() res: Response) {
    const result = await this.authService.validateOAuthLogin(req.user as OAuthProfile);
    res.json(result);
  }

  @Public()
  @UseGuards(GoogleAuthGuard)
  @Get('google')
  @ApiOperation({ summary: 'Start Google OAuth login flow' })
  googleLogin() {
    // Handled by GoogleAuthGuard (redirects to Google)
  }

  @Public()
  @UseGuards(GoogleAuthGuard)
  @Get('google/callback')
  @ApiOperation({ summary: 'Google OAuth callback' })
  async googleCallback(@Req() req: Request, @Res() res: Response) {
    const result = await this.authService.validateOAuthLogin(req.user as OAuthProfile);
    res.json(result);
  }
}
