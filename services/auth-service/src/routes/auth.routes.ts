import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validateRequest, authMiddleware, ROLES } from '@boiferi/shared';
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema
} from '../validators/auth.validator';

const router = Router();
const controller = new AuthController();

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password, confirmPassword]
 *             properties:
 *               name: { type: string, minLength: 2, maxLength: 100 }
 *               email: { type: string, format: email }
 *               phone: { type: string, maxLength: 20 }
 *               address: { type: string, maxLength: 500 }
 *               password: { type: string, minLength: 8, maxLength: 128 }
 *               confirmPassword: { type: string }
 *     responses:
 *       201: { description: User registered successfully }
 *       400: { description: Validation error }
 *       409: { description: Email already exists }
 */
router.post('/register', validateRequest({ body: registerSchema }), controller.register);
/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login with email and password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string, format: email }
 *               password: { type: string }
 *     responses:
 *       200: { description: Login successful, returns tokens }
 *       401: { description: Invalid credentials }
 */
router.post('/login', validateRequest({ body: loginSchema }), controller.login);
/**
 * @swagger
 * /api/v1/auth/logout:
 *   post:
 *     summary: Logout user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200: { description: Logout successful }
 */
router.post('/logout', validateRequest({ body: refreshTokenSchema }), controller.logout);
/**
 * @swagger
 * /api/v1/auth/refresh-token:
 *   post:
 *     summary: Refresh access token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200: { description: New tokens issued }
 *       401: { description: Invalid refresh token }
 */
router.post('/refresh-token', validateRequest({ body: refreshTokenSchema }), controller.refreshToken);
/**
 * @swagger
 * /api/v1/auth/forgot-password:
 *   post:
 *     summary: Request password reset email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string, format: email }
 *     responses:
 *       200: { description: Reset email sent }
 */
router.post('/forgot-password', validateRequest({ body: forgotPasswordSchema }), controller.forgotPassword);
/**
 * @swagger
 * /api/v1/auth/reset-password:
 *   post:
 *     summary: Reset password with token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token: { type: string }
 *               password: { type: string, minLength: 6 }
 *     responses:
 *       200: { description: Password reset successful }
 *       400: { description: Invalid or expired token }
 */
router.post('/reset-password', validateRequest({ body: resetPasswordSchema }), controller.resetPassword);
/**
 * @swagger
 * /api/v1/auth/verify:
 *   post:
 *     summary: Verify access token validity
 *     tags: [Auth]
 *     responses:
 *       200: { description: Token is valid }
 *       401: { description: Token is invalid or expired }
 */
router.post('/verify', controller.verifyToken);

/**
 * @swagger
 * /api/v1/auth/change-password:
 *   post:
 *     summary: Change user password
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               currentPassword: { type: string }
 *               newPassword: { type: string, minLength: 6 }
 *     responses:
 *       200: { description: Password changed successfully }
 *       401: { description: Unauthorized }
 */
router.post(
  '/change-password',
  authMiddleware([ROLES.CUSTOMER, ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  validateRequest({ body: changePasswordSchema }),
  controller.changePassword
);


/**
 * @swagger
 * /api/v1/auth/me:
 *   get:
 *     summary: Get current authenticated user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: User returned }
 *       401: { description: Unauthorized }
 */
router.get('/me', authMiddleware(), controller.getMe);

/**
 * @swagger
 * /api/v1/auth/admin/users:
 *   get:
 *     summary: List all users (admin)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Users list returned }
 *       401: { description: Unauthorized }
 */
router.get('/admin/users', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.listUsers);

/**
 * @swagger
 * /api/v1/auth/admin/users/{id}:
 *   get:
 *     summary: Get a user by ID (admin)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: User returned }
 *       401: { description: Unauthorized }
 */
router.get('/admin/users/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.getUser);

/**
 * @swagger
 * /api/v1/auth/admin/users/{id}:
 *   patch:
 *     summary: Update a user (admin)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               role: { type: string }
 *               isActive: { type: boolean }
 *     responses:
 *       200: { description: User updated }
 *       401: { description: Unauthorized }
 */
router.patch('/admin/users/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.updateUser);

/**
 * @swagger
 * /api/v1/auth/admin/users/{id}/status:
 *   patch:
 *     summary: Toggle user active status (admin)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               isActive: { type: boolean }
 *     responses:
 *       200: { description: Status updated }
 *       401: { description: Unauthorized }
 */
router.patch('/admin/users/:id/status', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.toggleStatus);

export default router;
