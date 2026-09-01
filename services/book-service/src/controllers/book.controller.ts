import { Request, Response, NextFunction } from 'express';
import { BookService } from '../services/book.service';
import { ApiResponse } from '@boiferi/shared';
import { uploadUrl } from '../utils/upload';

export class BookController {
  private readonly service = new BookService();

  private parseBody(body: Record<string, any>) {
    const data: any = {};
    // Keys whose empty string means "explicitly clear this relation/field"
    // (set to null) rather than "leave unchanged". Only nullable relations
    // belong here — categoryId/authorId are NOT NULL in the schema.
    const NULLABLE_ON_EMPTY = ['publisherId'];
    for (const key of Object.keys(body)) {
      const value = body[key];
      if (value === undefined) continue;
      if (value === '') {
        if (NULLABLE_ON_EMPTY.includes(key)) data[key] = null;
        continue;
      }
      if (key === 'price' || key === 'comparePrice' || key === 'originalPrice' || key === 'stock' || key === 'pages' || key === 'publishYear') {
        data[key] = Number(value);
      } else if (key === 'isFeatured' || key === 'bestseller' || key === 'newArrival' || key === 'awardWinning' || key === 'isActive') {
        data[key] = value === 'true' || value === true;
      } else if (key === 'tags' || key === 'coverColors' || key === 'formats') {
        try { data[key] = JSON.parse(value); } catch { data[key] = value; }
      } else {
        data[key] = value;
      }
    }
    return data;
  }

  listBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 20, category, search, featured, bestseller, newArrival } = req.query;
      const result = await this.service.listBooks({
        page: Number(page),
        limit: Number(limit),
        category: category as string,
        search: search as string,
        featured: featured === 'true' ? true : featured === 'false' ? false : undefined,
        bestseller: bestseller === 'true' ? true : bestseller === 'false' ? false : undefined,
        newArrival: newArrival === 'true' ? true : newArrival === 'false' ? false : undefined,
      });
      res.status(200).json(ApiResponse.success(result.data, 'Books retrieved', 200, result.meta));
    } catch (error) { next(error); }
  };

  adminListBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 20, category, search } = req.query;
      const result = await this.service.listAllBooksForAdmin({ page: Number(page), limit: Number(limit), category: category as string, search: search as string });
      res.status(200).json(ApiResponse.success(result.data, 'Books retrieved', 200, result.meta));
    } catch (error) { next(error); }
  };

  searchBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.service.searchBooks(req.query.q as string, req.query);
      res.status(200).json(ApiResponse.success(result.data, 'Search results', 200, result.meta));
    } catch (error) { next(error); }
  };

  getBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.service.getBook(req.params.id);
      res.status(200).json(ApiResponse.success(book));
    } catch (error) { next(error); }
  };

  createBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = this.parseBody(req.body);
      const files = (req as any).files;
      if (files?.coverImage?.[0]) data.coverImage = uploadUrl(files.coverImage[0].filename);
      if (files?.pdf?.[0]) data.pdfUrl = uploadUrl(files.pdf[0].filename);
      const book = await this.service.createBook(data);
      res.status(201).json(ApiResponse.success(book, 'Book created', 201));
    } catch (error) { next(error); }
  };

  updateBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = this.parseBody(req.body);
      const files = (req as any).files;
      if (files?.coverImage?.[0]) data.coverImage = uploadUrl(files.coverImage[0].filename);
      if (files?.pdf?.[0]) data.pdfUrl = uploadUrl(files.pdf[0].filename);
      const book = await this.service.updateBook(req.params.id, data);
      res.status(200).json(ApiResponse.success(book, 'Book updated'));
    } catch (error) { next(error); }
  };

  deleteBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.service.deleteBook(req.params.id);
      const message = result.hard
        ? 'Book permanently deleted'
        : 'Book deactivated. Click delete again to permanently remove it.';
      res.status(200).json(ApiResponse.success(null, message));
    } catch (error) { next(error); }
  };

  updateStock = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { quantity, lowStockThreshold } = req.body;
      if (quantity === undefined || quantity === null || typeof quantity !== 'number' || quantity < 0) {
        res.status(400).json(ApiResponse.error('Valid quantity is required', 400));
        return;
      }
      const inventory = await this.service.updateStock(req.params.id, quantity, lowStockThreshold);
      res.status(200).json(ApiResponse.success(inventory, 'Stock updated'));
    } catch (error) { next(error); }
  };

  getSimilarBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const books = await this.service.getSimilarBooks(req.params.id);
      res.status(200).json(ApiResponse.success(books));
    } catch (error) { next(error); }
  };

  listAuthors = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const authors = await this.service.listAuthors();
      res.status(200).json(ApiResponse.success(authors));
    } catch (error) { next(error); }
  };

  createAuthor = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const author = await this.service.createAuthor(req.body);
      res.status(201).json(ApiResponse.success(author, 'Author created', 201));
    } catch (error) { next(error); }
  };

  listPublishers = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const publishers = await this.service.listPublishers();
      res.status(200).json(ApiResponse.success(publishers));
    } catch (error) { next(error); }
  };

  createPublisher = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const publisher = await this.service.createPublisher(req.body);
      res.status(201).json(ApiResponse.success(publisher, 'Publisher created', 201));
    } catch (error) { next(error); }
  };

  adjustStock = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { delta } = req.body;
      if (delta === undefined || delta === null || typeof delta !== 'number') {
        res.status(400).json(ApiResponse.error('Valid delta is required', 400));
        return;
      }
      const inventory = await this.service.adjustStock(req.params.id, delta);
      res.status(200).json(ApiResponse.success(inventory, 'Stock adjusted'));
    } catch (error) { next(error); }
  };
}
