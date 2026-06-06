import { Request, Response, NextFunction } from 'express';
import { CategoryService } from '../services/category.service';
import { ApiResponse } from '@boiferi/shared';

export class CategoryController {
  private readonly service = new CategoryService();

  listCategories = async (_req: Request, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.listCategories())); } catch (e) { next(e); }
  };
  getCategory = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.getCategory(req.params.id))); } catch (e) { next(e); }
  };
  createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(201).json(ApiResponse.success(await this.service.createCategory(req.body), 'Category created', 201)); } catch (e) { next(e); }
  };
  updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(200).json(ApiResponse.success(await this.service.updateCategory(req.params.id, req.body), 'Category updated')); } catch (e) { next(e); }
  };
  deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
    try { await this.service.deleteCategory(req.params.id); res.status(200).json(ApiResponse.success(null, 'Category deleted')); } catch (e) { next(e); }
  };
}
