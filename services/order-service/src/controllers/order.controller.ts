import { Response, NextFunction } from 'express';
import { OrderService } from '../services/order.service';
import { ApiResponse, AuthenticatedRequest } from '@boiferi/shared';

export class OrderController {
  private readonly service = new OrderService();

  listOrders = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const result = await this.service.listOrders(req.user!.userId, req.user!.role, { page: Number(req.query.page || 1), limit: Number(req.query.limit || 20) });
      res.status(200).json(ApiResponse.success(result.data, 'Orders retrieved', 200, result.meta));
    } catch (e) { next(e); }
  };

  getOrder = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.getOrder(req.params.id, req.user!.userId, req.user!.role))); } catch (e) { next(e); }
  };

  createOrder = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      // Admins can place orders on behalf of a customer by passing userId in the body
      const userId = (req.user!.role === 'ADMIN' || req.user!.role === 'SUPER_ADMIN') && req.body.userId
        ? req.body.userId
        : req.user!.userId;
      res.status(201).json(ApiResponse.success(await this.service.createOrder(userId, req.body), 'Order created', 201));
    } catch (e) { next(e); }
  };

  updateStatus = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.updateStatus(req.params.id, req.body.status, req.body.note), 'Status updated')); } catch (e) { next(e); }
  };
}
