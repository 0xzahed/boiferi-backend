import { prisma } from '../utils/prisma';
import { User, RefreshToken, PasswordReset, AuditLog } from '../../generated/prisma';

export class AuthRepository {
  async findUserByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  }

  async findUserByPhone(phone: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { phone } });
  }

  async findUserById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  async createUser(data: { name: string; email?: string | null; password: string; phone: string; address?: string; role?: string }): Promise<User> {
    return prisma.user.create({ data: data as any });
  }

  async updateUser(id: string, data: Partial<User>): Promise<User> {
    return prisma.user.update({ where: { id }, data: data as any });
  }

  async createRefreshToken(data: {
    token: string;
    userId: string;
    expiresAt: Date;
    ipAddress?: string;
    userAgent?: string;
  }): Promise<RefreshToken> {
    return prisma.refreshToken.create({ data });
  }

  async findRefreshToken(token: string): Promise<RefreshToken | null> {
    return prisma.refreshToken.findUnique({ where: { token } });
  }

  async revokeRefreshToken(token: string): Promise<RefreshToken> {
    return prisma.refreshToken.update({
      where: { token },
      data: { isRevoked: true, revokedAt: new Date() }
    });
  }

  async revokeAllUserRefreshTokens(userId: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { userId, isRevoked: false },
      data: { isRevoked: true, revokedAt: new Date() }
    });
  }

  async createPasswordReset(data: { email: string; token: string; expiresAt: Date }): Promise<PasswordReset> {
    return prisma.passwordReset.create({ data: data as any });
  }

  async findPasswordReset(token: string): Promise<PasswordReset | null> {
    return prisma.passwordReset.findUnique({ where: { token } });
  }

  async markPasswordResetUsed(token: string): Promise<PasswordReset> {
    return prisma.passwordReset.update({ where: { token }, data: { used: true } });
  }

  async findAllUsers(): Promise<User[]> {
    return prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async createAuditLog(data: {
    userId?: string;
    action: string;
    resource?: string;
    details?: any;
    ipAddress?: string;
    userAgent?: string;
  }): Promise<AuditLog> {
    return prisma.auditLog.create({ data });
  }

  async createOtp(data: { email: string; phone?: string; code: string; expiresAt: Date }): Promise<any> {
    return prisma.otp.create({ data });
  }

  async findValidOtp(email: string, code: string): Promise<any | null> {
    return prisma.otp.findFirst({
      where: {
        email,
        code,
        used: false,
        expiresAt: { gt: new Date() }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async markOtpUsed(id: string): Promise<any> {
    return prisma.otp.update({ where: { id }, data: { used: true } });
  }
}
