import { Response, NextFunction } from 'express';
import { PaymentService } from '../services/payment.service';
import { ApiResponse, AuthenticatedRequest } from '@boiferi/shared';

export class PaymentController {
  private readonly service = new PaymentService();

  listPayments = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.listPayments(req.user!.userId, req.user!.role))); } catch (e) { next(e); }
  };
  getPayment = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.getPayment(req.params.id, req.user!.userId, req.user!.role))); } catch (e) { next(e); }
  };
  createPayment = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(201).json(ApiResponse.success(await this.service.createPayment(req.user!.userId, req.body), 'Payment initiated', 201)); } catch (e) { next(e); }
  };
  refundPayment = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.refundPayment(req.params.id), 'Payment refunded')); } catch (e) { next(e); }
  };
}
