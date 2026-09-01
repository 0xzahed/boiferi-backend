import { Request, Response, NextFunction } from 'express';
import { CmsService } from '../services/cms.service';
import { ApiResponse } from '@boiferi/shared';

export class CmsController {
  private readonly service = new CmsService();

  getPage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = await this.service.getPage(req.params.page);
      res.status(200).json(ApiResponse.success(page));
    } catch (error) { next(error); }
  };

  updatePage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = await this.service.updatePage(req.params.page, req.body);
      res.status(200).json(ApiResponse.success(page, 'Page updated'));
    } catch (error) { next(error); }
  };

  listMedia = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const media = await this.service.listMedia();
      res.status(200).json(ApiResponse.success(media));
    } catch (error) { next(error); }
  };

  createMedia = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const media = await this.service.createMedia(req.body);
      res.status(201).json(ApiResponse.success(media, 'Media created', 201));
    } catch (error) { next(error); }
  };

  deleteMedia = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteMedia(req.params.id);
      res.status(200).json(ApiResponse.success(null, 'Media deleted'));
    } catch (error) { next(error); }
  };
}
