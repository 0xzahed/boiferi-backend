import { AuthRepository } from '../repositories/auth.repository';
import {
  password,
  jwt,
  BadRequestException,
  UnauthorizedException,
  NotFoundException,
  ConflictException,
  ForbiddenException,
  logger
} from '@boiferi/shared';
import { RegisterDto, LoginDto, AuthResponseDto, ChangePasswordDto, ForgotPasswordDto, ResetPasswordDto } from '../dto/auth.dto';
import { v4 as uuidv4 } from 'uuid';

export class AuthService {
  private readonly repository: AuthRepository;

  constructor() {
    this.repository = new AuthRepository();
  }

  async register(dto: RegisterDto, ipAddress?: string, userAgent?: string): Promise<AuthResponseDto> {
    const existingUser = await this.repository.findUserByPhone(dto.phone);
    if (existingUser) {
      throw new ConflictException('Phone number already registered');
    }

    const hashedPassword = await password.hash(dto.password);
    const user = await this.repository.createUser({
      name: dto.name,
      email: dto.email || null,
      password: hashedPassword,
      phone: dto.phone,
      address: dto.address
    });

    await this.repository.createAuditLog({
      userId: user.id,
      action: 'USER_REGISTERED',
      resource: 'auth',
      ipAddress,
      userAgent
    });

    return this.generateTokens(user);
  }

  async login(dto: LoginDto, ipAddress?: string, userAgent?: string): Promise<AuthResponseDto> {
    const user = await this.repository.findUserByPhone(dto.phone);
    if (!user) {
      throw new UnauthorizedException('Invalid phone number or password');
    }

    if (!user.isActive) {
      throw new ForbiddenException('Account is deactivated');
    }

    const isValidPassword = await password.compare(dto.password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid phone number or password');
    }

    await this.repository.updateUser(user.id, { lastLoginAt: new Date() });

    await this.repository.createAuditLog({
      userId: user.id,
      action: 'USER_LOGGED_IN',
      resource: 'auth',
      ipAddress,
      userAgent
    });

    return this.generateTokens(user);
  }

  async logout(token: string): Promise<void> {
    const refreshToken = await this.repository.findRefreshToken(token);
    if (refreshToken && !refreshToken.isRevoked) {
      await this.repository.revokeRefreshToken(token);
    }
  }

  async refreshToken(token: string): Promise<AuthResponseDto> {
    const refreshToken = await this.repository.findRefreshToken(token);
    if (!refreshToken || refreshToken.isRevoked) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (new Date() > refreshToken.expiresAt) {
      throw new UnauthorizedException('Refresh token expired');
    }

    const user = await this.repository.findUserById(refreshToken.userId);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    await this.repository.revokeRefreshToken(token);

    return this.generateTokens(user);
  }

  async changePassword(userId: string, dto: ChangePasswordDto): Promise<void> {
    const user = await this.repository.findUserById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isValidPassword = await password.compare(dto.currentPassword, user.password);
    if (!isValidPassword) {
      throw new BadRequestException('Current password is incorrect');
    }

    const hashedPassword = await password.hash(dto.newPassword);
    await this.repository.updateUser(userId, { password: hashedPassword });
    await this.repository.revokeAllUserRefreshTokens(userId);

    await this.repository.createAuditLog({
      userId: user.id,
      action: 'PASSWORD_CHANGED',
      resource: 'auth'
    });
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<void> {
    const user = await this.repository.findUserByEmail(dto.email);
    if (!user) {
      return;
    }

    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 3600000); // 1 hour

    await this.repository.createPasswordReset({
      email: dto.email,
      token,
      expiresAt
    });

    logger.info(`Password reset token generated for ${dto.email}: ${token}`);
  }

  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    const reset = await this.repository.findPasswordReset(dto.token);
    if (!reset || reset.used || new Date() > reset.expiresAt) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    const user = await this.repository.findUserByEmail(reset.email);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const hashedPassword = await password.hash(dto.newPassword);
    await this.repository.updateUser(user.id, { password: hashedPassword });
    await this.repository.markPasswordResetUsed(dto.token);
    await this.repository.revokeAllUserRefreshTokens(user.id);

    await this.repository.createAuditLog({
      userId: user.id,
      action: 'PASSWORD_RESET',
      resource: 'auth'
    });
  }



  async getUserById(userId: string) {
    const user = await this.repository.findUserById(userId);
    if (!user) throw new NotFoundException('User not found');
    return { id: user.id, name: user.name, email: user.email, phone: user.phone, address: user.address, role: user.role, permissions: user.permissions ?? null, isActive: user.isActive, isEmailVerified: user.isEmailVerified, createdAt: user.createdAt };
  }

  async listUsers() {
    const users = await this.repository.findAllUsers();
    return users.map(u => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, address: u.address, role: u.role, permissions: u.permissions ?? null, isActive: u.isActive, isEmailVerified: u.isEmailVerified, createdAt: u.createdAt }));
  }

  async updateUser(userId: string, data: any) {
    const user = await this.repository.findUserById(userId);
    if (!user) throw new NotFoundException('User not found');
    return this.repository.updateUser(userId, data);
  }

  async toggleUserStatus(userId: string, isActive: boolean) {
    const user = await this.repository.findUserById(userId);
    if (!user) throw new NotFoundException('User not found');
    await this.repository.updateUser(userId, { isActive });
  }
  async verifyToken(token: string): Promise<{ valid: boolean; user: any }> {
    try {
      const payload = jwt.verifyAccessToken(token);
      const user = await this.repository.findUserById(payload.userId);
      if (!user || !user.isActive) {
        return { valid: false, user: null };
      }
      return {
        valid: true,
        user: {
          userId: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          permissions: user.permissions ?? null
        }
      };
    } catch {
      return { valid: false, user: null };
    }
  }

  private async generateTokens(user: any): Promise<AuthResponseDto> {
    const accessToken = jwt.generateAccessToken({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: user.permissions ?? null
    });

    const refreshTokenString = jwt.generateRefreshToken({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });

    const refreshExpires = new Date();
    refreshExpires.setDate(refreshExpires.getDate() + 7);

    await this.repository.createRefreshToken({
      token: refreshTokenString,
      userId: user.id,
      expiresAt: refreshExpires
    });

    return {
      accessToken,
      refreshToken: refreshTokenString,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        permissions: user.permissions ?? null
      }
    };
  }

  async sendOtp(email: string, phone?: string): Promise<void> {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await this.repository.createOtp({ email, phone, code, expiresAt });
    logger.info(`OTP generated for ${email}: ${code}`);
  }

  async verifyOtp(email: string, code: string): Promise<boolean> {
    const otp = await this.repository.findValidOtp(email, code);
    if (!otp) {
      throw new BadRequestException('Invalid or expired OTP');
    }
    await this.repository.markOtpUsed(otp.id);
    return true;
  }
}
