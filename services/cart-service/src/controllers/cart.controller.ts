import { Response, NextFunction } from 'express';
import { CartService } from '../services/cart.service';
import { ApiResponse, AuthenticatedRequest } from '@boiferi/shared';

export class CartController {
  private readonly service = new CartService();

  getCart = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.getCart(req.user!.userId))); } catch (e) { next(e); }
  };
  addItem = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(201).json(ApiResponse.success(await this.service.addItem(req.user!.userId, req.body), 'Item added', 201)); } catch (e) { next(e); }
  };
  updateItem = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.updateItem(req.user!.userId, req.params.bookId, req.body.quantity), 'Item updated')); } catch (e) { next(e); }
  };
  removeItem = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { await this.service.removeItem(req.user!.userId, req.params.bookId); res.status(200).json(ApiResponse.success(null, 'Item removed')); } catch (e) { next(e); }
  };
  clearCart = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { await this.service.clearCart(req.user!.userId); res.status(200).json(ApiResponse.success(null, 'Cart cleared')); } catch (e) { next(e); }
  };
}
