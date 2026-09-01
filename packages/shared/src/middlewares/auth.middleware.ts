import { Request, Response, NextFunction } from 'express';
import { jwt, TokenPayload } from '../utils/jwt';
import { UnauthorizedException, ForbiddenException } from '../exceptions/http.exception';
import { httpClient } from '../utils/http-client';
import { ROLES, hasPermission } from '../constants';

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload & { permissions?: string[] | null };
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
          const response = await httpClient.post<{ valid: boolean; user: TokenPayload & { permissions?: string[] | null } }>(
            `${authServiceUrl}/api/v1/auth/verify`,
            { token }
          );

          const verified = (response as any).data ?? response;

          if (!verified.valid) {
            throw new UnauthorizedException('Invalid token');
          }

          req.user = verified.user;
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

/**
 * Middleware that checks for a granular permission.
 * ADMIN / SUPER_ADMIN always pass. MODERATOR must have the permission in its list.
 * Must be used AFTER authMiddleware.
 */
export function permissionMiddleware(permission: string) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new UnauthorizedException('Authentication required');
      }
      const role = req.user.role;
      const perms = (req.user as any).permissions;
      if (!hasPermission(role, permission, perms)) {
        throw new ForbiddenException(`You do not have the '${permission}' permission`);
      }
      next();
    } catch (error) {
      next(error);
    }
  };
}

/**
 * Convenience: auth + permission check in one.
 * Allowed roles default to [ADMIN, SUPER_ADMIN, MODERATOR] (moderator needs the permission).
 */
export function authWithPermission(permission: string, allowedRoles: string[] = [ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.MODERATOR]) {
  return [authMiddleware(allowedRoles), permissionMiddleware(permission)];
}
