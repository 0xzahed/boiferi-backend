export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  MODERATOR: 'MODERATOR',
  CUSTOMER: 'CUSTOMER'
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

/**
 * Granular permissions a MODERATOR can be granted.
 * ADMIN / SUPER_ADMIN always have all permissions implicitly.
 */
export const PERMISSIONS = {
  BOOKS: 'books',           // manage books (create/edit/delete)
  CATEGORIES: 'categories', // manage categories
  INVENTORY: 'inventory',   // manage inventory/stock
  ORDERS: 'orders',         // view & update orders
  USERS: 'users',           // view & manage users (cannot change roles)
  REVIEWS: 'reviews',       // moderate reviews
  COUPONS: 'coupons',       // manage coupons
  NOTIFICATIONS: 'notifications', // send notifications
  REPORTS: 'reports',       // view reports/analytics
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS: Permission[] = Object.values(PERMISSIONS);

/** Check if a user has a given permission. ADMIN/SUPER_ADMIN always pass. */
export function hasPermission(userRole: string | undefined, permission: string, userPermissions?: string[] | null): boolean {
  if (!userRole) return false;
  if (userRole === ROLES.ADMIN || userRole === ROLES.SUPER_ADMIN) return true;
  if (userRole === ROLES.MODERATOR) {
    return Array.isArray(userPermissions) && userPermissions.includes(permission);
  }
  return false;
}

export const ORDER_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  SHIPPED: 'SHIPPED',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  REFUNDED: 'REFUNDED'
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  REFUNDED: 'REFUNDED',
  CANCELLED: 'CANCELLED'
} as const;

export const CART_STATUS = {
  ACTIVE: 'ACTIVE',
  CHECKED_OUT: 'CHECKED_OUT',
  ABANDONED: 'ABANDONED'
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500
} as const;
