import jwt, { SignOptions } from 'jsonwebtoken';
import { UnauthorizedException, InternalServerErrorException } from '../exceptions/http.exception';

export interface TokenPayload {
  userId: string;
  name: string;
  email: string;
  role: string;
  permissions?: string[] | null;
  type?: 'access' | 'refresh';
}

class JwtUtil {
  private get accessSecret(): string {
    const secret = process.env.JWT_ACCESS_SECRET;
    if (!secret) throw new InternalServerErrorException('JWT_ACCESS_SECRET is not defined');
    return secret;
  }

  private get refreshSecret(): string {
    const secret = process.env.JWT_REFRESH_SECRET;
    if (!secret) throw new InternalServerErrorException('JWT_REFRESH_SECRET is not defined');
    return secret;
  }

  generateAccessToken(payload: Omit<TokenPayload, 'type'>): string {
    return jwt.sign(
      { ...payload, type: 'access' },
      this.accessSecret,
      { expiresIn: process.env.JWT_ACCESS_EXPIRATION || '15m' } as SignOptions
    );
  }

  generateRefreshToken(payload: Omit<TokenPayload, 'type'>): string {
    return jwt.sign(
      { ...payload, type: 'refresh' },
      this.refreshSecret,
      { expiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d' } as SignOptions
    );
  }

  verifyAccessToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, this.accessSecret) as TokenPayload;
    } catch {
      throw new UnauthorizedException('Invalid or expired access token');
    }
  }

  verifyRefreshToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, this.refreshSecret) as TokenPayload;
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  decode(token: string): TokenPayload | null {
    try {
      return jwt.decode(token) as TokenPayload;
    } catch {
      return null;
    }
  }
}

export const jwtUtil = new JwtUtil();
export { jwtUtil as jwt };
