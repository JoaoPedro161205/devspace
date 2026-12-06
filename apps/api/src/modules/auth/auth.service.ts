import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import * as qrcode from 'qrcode';
import * as speakeasy from 'speakeasy';
import { PrismaService } from '../../common/database/prisma.service';
import { RabbitMqService } from '../../common/infrastructure/rabbitmq/rabbitmq.service';
import { Role } from '../../common/enums/role.enum';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { OAuthProfile } from './strategies/github.strategy';
import { JwtPayload } from './interfaces/jwt-payload.interface';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
  roles: string[];
}

const SALT_ROUNDS = 12;
const DEFAULT_ROLE = Role.MEMBER;

const USER_WITH_PROFILE_INCLUDE = {
  profile: true,
  roles: { include: { role: true } },
} as const;

type UserWithProfile = Prisma.UserGetPayload<{ include: typeof USER_WITH_PROFILE_INCLUDE }>;

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly rabbitMqService: RabbitMqService,
  ) {}

  async register(dto: RegisterDto): Promise<{ user: AuthenticatedUser; tokens: AuthTokens }> {
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ email: dto.email }, { username: dto.username }] },
    });

    if (existing) {
      throw new ConflictException('Email or username is already in use');
    }

    const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        username: dto.username,
        passwordHash,
        profile: { create: { displayName: dto.displayName ?? dto.username } },
        roles: { create: { role: { connectOrCreate: { where: { name: DEFAULT_ROLE }, create: { name: DEFAULT_ROLE, isSystem: true } } } } },
      },
      include: USER_WITH_PROFILE_INCLUDE,
    });

    await this.issueEmailVerificationToken(user.id, user.email);
    await this.rabbitMqService.publish('user.registered', { userId: user.id, email: user.email });

    const tokens = await this.generateTokens(user);
    return { user: this.toAuthenticatedUser(user), tokens };
  }

  async login(dto: LoginDto): Promise<{ user: AuthenticatedUser; tokens: AuthTokens }> {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: USER_WITH_PROFILE_INCLUDE,
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.isTwoFactorEnabled) {
      if (!dto.twoFactorCode) {
        throw new UnauthorizedException('Two-factor authentication code is required');
      }
      const isValid = this.verifyTwoFactorCode(user.twoFactorSecret ?? '', dto.twoFactorCode);
      if (!isValid) {
        throw new UnauthorizedException('Invalid two-factor authentication code');
      }
    }

    await this.prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });

    const tokens = await this.generateTokens(user);
    return { user: this.toAuthenticatedUser(user), tokens };
  }

  async logout(userId: string, refreshToken?: string): Promise<void> {
    if (refreshToken) {
      await this.prisma.refreshToken.updateMany({
        where: { userId, tokenHash: this.hashToken(refreshToken), revokedAt: null },
        data: { revokedAt: new Date() },
      });
    } else {
      await this.prisma.refreshToken.updateMany({
        where: { userId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
  }

  async refreshTokens(refreshToken: string, payload: JwtPayload): Promise<AuthTokens> {
    const tokenHash = this.hashToken(refreshToken);
    const storedToken = await this.prisma.refreshToken.findUnique({ where: { tokenHash } });

    if (!storedToken || storedToken.revokedAt || storedToken.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token is invalid or expired');
    }

    const user = await this.findUserWithProfile(payload.sub);
    if (!user) {
      throw new UnauthorizedException('User no longer exists');
    }

    const tokens = await this.generateTokens(user);

    await this.prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revokedAt: new Date(), replacedBy: this.hashToken(tokens.refreshToken) },
    });

    return tokens;
  }

  async validateOAuthLogin(profile: OAuthProfile): Promise<{ user: AuthenticatedUser; tokens: AuthTokens }> {
    let user = await this.prisma.user.findFirst({
      where: { email: profile.email ?? undefined },
      include: USER_WITH_PROFILE_INCLUDE,
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          email: profile.email ?? `${profile.providerId}@${profile.provider}.oauth`,
          username: await this.generateUniqueUsername(profile.username ?? profile.provider),
          passwordHash: await bcrypt.hash(crypto.randomUUID(), SALT_ROUNDS),
          isEmailVerified: true,
          profile: {
            create: {
              displayName: profile.displayName ?? profile.username ?? profile.provider,
              avatarUrl: profile.avatarUrl,
            },
          },
          roles: {
            create: {
              role: {
                connectOrCreate: { where: { name: DEFAULT_ROLE }, create: { name: DEFAULT_ROLE, isSystem: true } },
              },
            },
          },
        },
        include: USER_WITH_PROFILE_INCLUDE,
      });
      await this.rabbitMqService.publish('user.registered', { userId: user.id, email: user.email });
    }

    const tokens = await this.generateTokens(user);
    return { user: this.toAuthenticatedUser(user), tokens };
  }

  async forgotPassword(email: string): Promise<{ message: string }> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      return { message: 'If that email exists, a reset link has been sent' };
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
    await this.prisma.passwordReset.create({ data: { userId: user.id, token: resetToken, expiresAt } });

    this.logger.log(`Password reset token generated for ${email} (send via mail provider)`);
    return { message: 'If that email exists, a reset link has been sent' };
  }

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    const resetRecord = await this.prisma.passwordReset.findUnique({ where: { token } });
    if (!resetRecord || resetRecord.usedAt || resetRecord.expiresAt < new Date()) {
      throw new BadRequestException('Reset token is invalid or has expired');
    }

    const passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await this.prisma.$transaction([
      this.prisma.user.update({ where: { id: resetRecord.userId }, data: { passwordHash } }),
      this.prisma.passwordReset.update({ where: { id: resetRecord.id }, data: { usedAt: new Date() } }),
      this.prisma.refreshToken.updateMany({
        where: { userId: resetRecord.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      }),
    ]);

    return { message: 'Password has been reset successfully' };
  }

  async issueEmailVerificationToken(userId: string, email: string): Promise<void> {
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await this.prisma.emailVerification.create({ data: { userId, token: verificationToken, expiresAt } });
    this.logger.log(`Email verification token generated for ${email} (send via mail provider)`);
  }

  async verifyEmail(token: string): Promise<{ message: string }> {
    const verification = await this.prisma.emailVerification.findUnique({ where: { token } });
    if (!verification || verification.verifiedAt || verification.expiresAt < new Date()) {
      throw new BadRequestException('Verification token is invalid or has expired');
    }

    await this.prisma.$transaction([
      this.prisma.user.update({ where: { id: verification.userId }, data: { isEmailVerified: true } }),
      this.prisma.emailVerification.update({ where: { id: verification.id }, data: { verifiedAt: new Date() } }),
    ]);

    return { message: 'Email verified successfully' };
  }

  async generateTwoFactorSecret(userId: string, email: string) {
    const appName = this.configService.get<string>('twoFactor.appName', 'DevSpace');
    const secret = speakeasy.generateSecret({ name: `${appName} (${email})` });

    await this.prisma.user.update({
      where: { id: userId },
      data: { twoFactorSecret: secret.base32 },
    });

    const qrCodeDataUrl = await qrcode.toDataURL(secret.otpauth_url ?? '');

    return {
      secret: secret.base32,
      otpAuthUrl: secret.otpauth_url ?? '',
      qrCodeDataUrl,
    };
  }

  async enableTwoFactor(userId: string, code: string): Promise<{ message: string }> {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user?.twoFactorSecret) {
      throw new BadRequestException('Two-factor secret has not been generated yet');
    }

    const isValid = this.verifyTwoFactorCode(user.twoFactorSecret, code);
    if (!isValid) {
      throw new BadRequestException('Invalid two-factor authentication code');
    }

    await this.prisma.user.update({ where: { id: userId }, data: { isTwoFactorEnabled: true } });
    return { message: 'Two-factor authentication enabled' };
  }

  async disableTwoFactor(userId: string): Promise<{ message: string }> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { isTwoFactorEnabled: false, twoFactorSecret: null },
    });
    return { message: 'Two-factor authentication disabled' };
  }

  private verifyTwoFactorCode(secret: string, code: string): boolean {
    return speakeasy.totp.verify({ secret, encoding: 'base32', token: code, window: 1 });
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  private async findUserWithProfile(userId: string): Promise<UserWithProfile | null> {
    return this.prisma.user.findUnique({ where: { id: userId }, include: USER_WITH_PROFILE_INCLUDE });
  }

  private async generateTokens(user: NonNullable<UserWithProfile>): Promise<AuthTokens> {
    const roles = user.roles.map((userRole) => userRole.role.name);
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      username: user.username,
      roles,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('jwt.accessSecret'),
      expiresIn: this.configService.get<string>('jwt.accessExpiresIn', '15m'),
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('jwt.refreshSecret'),
      expiresIn: this.configService.get<string>('jwt.refreshExpiresIn', '7d'),
    });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.prisma.refreshToken.create({
      data: { tokenHash: this.hashToken(refreshToken), userId: user.id, expiresAt },
    });

    return { accessToken, refreshToken };
  }

  private async generateUniqueUsername(base: string): Promise<string> {
    const sanitized = base.replace(/[^a-zA-Z0-9_]/g, '').slice(0, 20) || 'user';
    let candidate = sanitized;
    let suffix = 0;

    while (await this.prisma.user.findUnique({ where: { username: candidate } })) {
      suffix += 1;
      candidate = `${sanitized}${suffix}`;
    }

    return candidate;
  }

  private toAuthenticatedUser(user: NonNullable<UserWithProfile>): AuthenticatedUser {
    return {
      id: user.id,
      email: user.email,
      username: user.username,
      displayName: user.profile?.displayName ?? null,
      avatarUrl: user.profile?.avatarUrl ?? null,
      roles: user.roles.map((userRole) => userRole.role.name),
    };
  }
}
