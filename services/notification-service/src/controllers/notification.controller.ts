import { Response, NextFunction } from 'express';
import { NotificationService } from '../services/notification.service';
import { ApiResponse, AuthenticatedRequest } from '@boiferi/shared';

export class NotificationController {
  private readonly service = new NotificationService();

  listNotifications = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.listByUser(req.user!.userId))); } catch (e) { next(e); }
  };
  markAsRead = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.markAsRead(req.params.id, req.user!.userId), 'Marked as read')); } catch (e) { next(e); }
  };
  sendEmail = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.sendEmail(req.body), 'Email sent')); } catch (e) { next(e); }
  };
  sendNotification = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { res.status(201).json(ApiResponse.success(await this.service.createNotification(req.body), 'Notification sent', 201)); } catch (e) { next(e); }
  };
  markAllAsRead = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { await this.service.markAllAsRead(req.user!.userId); res.status(200).json(ApiResponse.success(null, 'All notifications marked as read')); } catch (e) { next(e); }
  };
  dismissNotification = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try { await this.service.dismissNotification(req.params.id, req.user!.userId); res.status(200).json(ApiResponse.success(null, 'Notification dismissed')); } catch (e) { next(e); }
  };
}