import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { ApiResponse, AuthenticatedRequest } from '@boiferi/shared';

export class AuthController {
  private readonly service: AuthService;

  constructor() {
    this.service = new AuthService();
  }

  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.service.register(req.body, req.ip, req.get('user-agent'));
      res.status(201).json(ApiResponse.success(result, 'User registered successfully', 201));
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.service.login(req.body, req.ip, req.get('user-agent'));
      res.status(200).json(ApiResponse.success(result, 'Login successful'));
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const refreshToken = req.body.refreshToken;
      await this.service.logout(refreshToken);
      res.status(200).json(ApiResponse.success(null, 'Logout successful'));
    } catch (error) {
      next(error);
    }
  };

  refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.service.refreshToken(req.body.refreshToken);
      res.status(200).json(ApiResponse.success(result, 'Token refreshed successfully'));
    } catch (error) {
      next(error);
    }
  };

  changePassword = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.changePassword(req.user!.userId, req.body);
      res.status(200).json(ApiResponse.success(null, 'Password changed successfully'));
    } catch (error) {
      next(error);
    }
  };

  forgotPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.forgotPassword(req.body);
      res.status(200).json(ApiResponse.success(null, 'If the email exists, a reset link has been sent'));
    } catch (error) {
      next(error);
    }
  };

  resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.resetPassword(req.body);
      res.status(200).json(ApiResponse.success(null, 'Password reset successfully'));
    } catch (error) {
      next(error);
    }
  };

  verifyToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.service.verifyToken(req.body.token);
      res.status(200).json(ApiResponse.success(result));
    } catch (error) {
      next(error);
    }
  };

  getMe = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.service.getUserById(req.user!.userId);
      res.status(200).json(ApiResponse.success(user));
    } catch (error) {
      next(error);
    }
  };

  updateMe = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      // Only allow name and email updates for self
      const { name, email } = req.body;
      const updateData: any = {};
      if (typeof name === 'string') updateData.name = name;
      if (typeof email === 'string') updateData.email = email || null;
      const user = await this.service.updateUser(req.user!.userId, updateData);
      res.status(200).json(ApiResponse.success(user, 'Profile updated successfully'));
    } catch (error) {
      next(error);
    }
  };

  listUsers = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await this.service.listUsers();
      res.status(200).json(ApiResponse.success(users));
    } catch (error) {
      next(error);
    }
  };

  getUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.service.getUserById(req.params.id);
      res.status(200).json(ApiResponse.success(user));
    } catch (error) {
      next(error);
    }
  };

  updateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.service.updateUser(req.params.id, req.body);
      res.status(200).json(ApiResponse.success(user, 'User updated'));
    } catch (error) {
      next(error);
    }
  };

  toggleStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.toggleUserStatus(req.params.id, req.body.isActive);
      res.status(200).json(ApiResponse.success(null, 'User status updated'));
    } catch (error) {
      next(error);
    }
  };

  sendOtp = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.sendOtp(req.body.email, req.body.phone);
      res.status(200).json(ApiResponse.success(null, 'OTP sent successfully'));
    } catch (error) {
      next(error);
    }
  };

  verifyOtp = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const verified = await this.service.verifyOtp(req.body.email, req.body.otp);
      res.status(200).json(ApiResponse.success({ verified }, 'OTP verified'));
    } catch (error) {
      next(error);
    }
  };
}
