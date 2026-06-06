import { Request, Response, NextFunction } from 'express';
import { CouponService } from '../services/coupon.service';
import { ApiResponse } from '@boiferi/shared';

export class CouponController {
  private readonly service = new CouponService();

  validateCoupon = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.service.validateCoupon(req.body.code, req.body.amount);
      res.status(200).json(ApiResponse.success(result));
    } catch (error) { next(error); }
  };

  listCoupons = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const coupons = await this.service.listCoupons();
      res.status(200).json(ApiResponse.success(coupons));
    } catch (error) { next(error); }
  };

  createCoupon = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const coupon = await this.service.createCoupon(req.body);
      res.status(201).json(ApiResponse.success(coupon, 'Coupon created', 201));
    } catch (error) { next(error); }
  };

  updateCoupon = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const coupon = await this.service.updateCoupon(req.params.id, req.body);
      res.status(200).json(ApiResponse.success(coupon, 'Coupon updated'));
    } catch (error) { next(error); }
  };

  deleteCoupon = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteCoupon(req.params.id);
      res.status(200).json(ApiResponse.success(null, 'Coupon deleted'));
    } catch (error) { next(error); }
  };
}
