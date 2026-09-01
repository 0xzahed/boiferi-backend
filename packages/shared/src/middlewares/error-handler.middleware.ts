import { Request, Response, NextFunction } from 'express';
import { HttpException, ConflictException, NotFoundException, BadRequestException } from '../exceptions/http.exception';
import { ApiResponse } from '../utils/response';
import { logger } from '../utils/logger';

/**
 * Map PrismaClientKnownRequestError (and the rare PrismaClientValidationError)
 * to a sensible HttpException without coupling this package to @prisma/client.
 * Prisma known errors expose a `code` (e.g. "P2002") and `meta` object.
 */
function normalizePrismaError(err: Error): HttpException | null {
  const code = (err as any).code;
  if (!code || typeof code !== 'string' || !code.startsWith('P')) {
    return null;
  }
  const meta = (err as any).meta || {};
  const target = Array.isArray(meta.target) ? meta.target.join(', ') : '';

  switch (code) {
    case 'P2002': // unique constraint violation
      return new ConflictException(
        target
          ? `A record with this ${target} already exists`
          : 'A record with these fields already exists'
      );
    case 'P2025': { // record not found / required relation missing
      const cause = meta.cause ? String(meta.cause) : err.message;
      return new NotFoundException(cause || 'Record not found');
    }
    case 'P2003': { // foreign key constraint violation
      const field = meta.field_name ? String(meta.field_name) : '';
      return new BadRequestException(
        field
          ? `Referenced ${field} does not exist`
          : 'Referenced record does not exist'
      );
    }
    case 'P2014': // invalid required relation
      return new BadRequestException(err.message);
    default:
      return null;
  }
}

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

  const prismaError = normalizePrismaError(err);
  if (prismaError) {
    res.status(prismaError.statusCode).json(
      ApiResponse.error(prismaError.message, prismaError.statusCode)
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
