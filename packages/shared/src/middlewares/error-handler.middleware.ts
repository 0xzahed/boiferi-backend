import { Request, Response, NextFunction } from 'express';
import { HttpException } from '../exceptions/http.exception';
import { ApiResponse } from '../utils/response';
import { logger } from '../utils/logger';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  logger.error('Error occurred', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  if (err instanceof HttpException) {
    res.status(err.statusCode).json(
      ApiResponse.error(err.message, err.statusCode, err.errors)
    );
    return;
  }

  const statusCode = (err as any).statusCode || 500;
  res.status(statusCode).json(
    ApiResponse.error(
      process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message,
      statusCode
    )
  );
}
