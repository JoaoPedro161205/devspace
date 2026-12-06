export interface JwtPayload {
  sub: string;
  email: string;
  username: string;
  roles: string[];
}

export interface RefreshTokenPayload extends JwtPayload {
  tokenId: string;
}
