import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const GitHubStrategy = require('passport-github2').Strategy;

export interface OAuthProfile {
  provider: 'github' | 'google';
  providerId: string;
  email?: string;
  username?: string;
  displayName?: string;
  avatarUrl?: string;
}

@Injectable()
export class GithubStrategy extends PassportStrategy(GitHubStrategy, 'github') {
  constructor(configService: ConfigService) {
    super({
      clientID: configService.get<string>('oauth.github.clientId') || 'stub-client-id',
      clientSecret: configService.get<string>('oauth.github.clientSecret') || 'stub-client-secret',
      callbackURL:
        configService.get<string>('oauth.github.callbackUrl') ||
        'http://localhost:3000/api/v1/auth/github/callback',
      scope: ['user:email'],
    });
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: any,
  ): Promise<OAuthProfile> {
    return {
      provider: 'github',
      providerId: profile.id,
      email: profile.emails?.[0]?.value,
      username: profile.username,
      displayName: profile.displayName,
      avatarUrl: profile.photos?.[0]?.value,
    };
  }
}
