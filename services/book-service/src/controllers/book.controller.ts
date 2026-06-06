import { Request, Response, NextFunction } from 'express';
import { BookService } from '../services/book.service';
import { ApiResponse } from '@boiferi/shared';

export class BookController {
  private readonly service = new BookService();

  listBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 20, category, search } = req.query;
      const result = await this.service.listBooks({ page: Number(page), limit: Number(limit), category: category as string, search: search as string });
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
      const book = await this.service.createBook(req.body);
      res.status(201).json(ApiResponse.success(book, 'Book created', 201));
    } catch (error) { next(error); }
  };

  updateBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.service.updateBook(req.params.id, req.body);
      res.status(200).json(ApiResponse.success(book, 'Book updated'));
    } catch (error) { next(error); }
  };

  deleteBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.service.deleteBook(req.params.id);
      res.status(200).json(ApiResponse.success(null, 'Book deleted'));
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
}
