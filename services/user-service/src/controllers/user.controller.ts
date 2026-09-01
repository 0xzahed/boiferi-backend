import { Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { ApiResponse, AuthenticatedRequest } from '@boiferi/shared';

export class UserController {
  private readonly service: UserService;

  constructor() {
    this.service = new UserService();
  }

  getProfile = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const profile = await this.service.getProfile(req.user!.userId);
      res.status(200).json(ApiResponse.success(profile));
    } catch (error) {
      next(error);
    }
  };

  updateProfile = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const profile = await this.service.updateProfile(req.user!.userId, req.body);
      res.status(200).json(ApiResponse.success(profile, 'Profile updated successfully'));
    } catch (error) {
      next(error);
    }
  };

  getAddresses = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const addresses = await this.service.getAddresses(req.user!.userId);
      res.status(200).json(ApiResponse.success(addresses));
    } catch (error) {
      next(error);
    }
  };

  createAddress = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const address = await this.service.createAddress(req.user!.userId, req.body);
      res.status(201).json(ApiResponse.success(address, 'Address created successfully', 201));
    } catch (error) {
      next(error);
    }
  };

  updateAddress = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const address = await this.service.updateAddress(req.user!.userId, req.params.id, req.body);
      res.status(200).json(ApiResponse.success(address, 'Address updated successfully'));
    } catch (error) {
      next(error);
    }
  };

  deleteAddress = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.deleteAddress(req.user!.userId, req.params.id);
      res.status(200).json(ApiResponse.success(null, 'Address deleted successfully'));
    } catch (error) {
      next(error);
    }
  };

  getWishlist = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const wishlist = await this.service.getWishlist(req.user!.userId);
      res.status(200).json(ApiResponse.success(wishlist));
    } catch (error) {
      next(error);
    }
  };

  addToWishlist = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const item = await this.service.addToWishlist(req.user!.userId, req.body.bookId);
      res.status(201).json(ApiResponse.success(item, 'Added to wishlist', 201));
    } catch (error) {
      next(error);
    }
  };

  removeFromWishlist = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.removeFromWishlist(req.user!.userId, req.params.bookId);
      res.status(200).json(ApiResponse.success(null, 'Removed from wishlist'));
    } catch (error) {
      next(error);
    }
  };

  getPreferences = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const preferences = await this.service.getPreferences(req.user!.userId);
      res.status(200).json(ApiResponse.success(preferences));
    } catch (error) {
      next(error);
    }
  };

  updatePreferences = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const preferences = await this.service.updatePreferences(req.user!.userId, req.body);
      res.status(200).json(ApiResponse.success(preferences, 'Preferences updated'));
    } catch (error) {
      next(error);
    }
  };
}
