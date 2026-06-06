import { Request, Response, NextFunction } from 'express';
import { ReviewService } from '../services/review.service';
import { ApiResponse, AuthenticatedRequest } from '@boiferi/shared';

export class ReviewController {
  private readonly service = new ReviewService();

  listByBook = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.listByBook(req.params.bookId))); } catch (e) { next(e); }
  };
  getAverageRating = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.getAverageRating(req.params.bookId))); } catch (e) { next(e); }
  };
  createReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(201).json(ApiResponse.success(await this.service.createReview(req.user!.userId, req.body), 'Review created', 201)); } catch (e) { next(e); }
  };
  updateReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.updateReview(req.params.id, req.user!.userId, req.body), 'Review updated')); } catch (e) { next(e); }
  };
  deleteReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { await this.service.deleteReview(req.params.id, req.user!.userId); res.status(200).json(ApiResponse.success(null, 'Review deleted')); } catch (e) { next(e); }
  };

  listAllReviews = async (_req: Request, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.listAllReviews())); } catch (e) { next(e); }
  };

  updateReviewStatus = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.updateReviewStatus(req.params.id, req.body.status), 'Status updated')); } catch (e) { next(e); }
  };
}
