import { Request, Response, NextFunction } from 'express';
import { jwt, TokenPayload } from '../utils/jwt';
import { UnauthorizedException, ForbiddenException } from '../exceptions/http.exception';
import { httpClient } from '../utils/http-client';

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export function authMiddleware(allowedRoles?: string[]) {
  return async (req: AuthenticatedRequest, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new UnauthorizedException('Access token is required');
      }

      const token = authHeader.split(' ')[1];

      // Verify token via Auth Service for centralized validation
      const authServiceUrl = process.env.AUTH_SERVICE_URL;
      if (authServiceUrl) {
        try {
          const response = await httpClient.post<{ valid: boolean; user: TokenPayload }>(
            `${authServiceUrl}/api/v1/auth/verify`,
            { token }
          );

          if (!response.valid) {
            throw new UnauthorizedException('Invalid token');
          }

          req.user = response.user;
        } catch (error: any) {
          if (error.response?.status === 401) {
            throw new UnauthorizedException('Invalid or expired token');
          }
          // Fallback to local verification if auth service is unavailable
          req.user = jwt.verifyAccessToken(token);
        }
      } else {
        req.user = jwt.verifyAccessToken(token);
      }

      if (allowedRoles && allowedRoles.length > 0) {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
          throw new ForbiddenException('You do not have permission to access this resource');
        }
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
