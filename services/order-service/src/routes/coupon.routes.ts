import { Router } from 'express';
import { CouponController } from '../controllers/coupon.controller';
import { authMiddleware, ROLES, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new CouponController();

const couponSchema = Joi.object({
  code: Joi.string().required(),
  type: Joi.string().valid('PERCENT', 'FIXED').required(),
  value: Joi.number().positive().required(),
  minSpend: Joi.number().positive().optional(),
  description: Joi.string().required(),
  active: Joi.boolean().optional(),
  expiresAt: Joi.date().optional()
});

/**
 * @swagger
 * /api/v1/orders/coupons/validate:
 *   post:
 *     summary: Validate a coupon code
 *     tags: [Coupons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code: { type: string }
 *               amount: { type: number }
 *     responses:
 *       200: { description: Coupon valid }
 *       400: { description: Invalid coupon }
 */
router.post('/validate', validateRequest({ body: Joi.object({ code: Joi.string().required(), amount: Joi.number().positive().required() }) }), controller.validateCoupon);

/**
 * @swagger
 * /api/v1/orders/admin/coupons:
 *   get:
 *     summary: List all coupons (admin)
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Coupons list returned }
 *       401: { description: Unauthorized }
 */
router.get('/admin/coupons', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.listCoupons);

/**
 * @swagger
 * /api/v1/orders/admin/coupons:
 *   post:
 *     summary: Create a new coupon (admin)
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code: { type: string }
 *               type: { type: string, enum: [PERCENT, FIXED] }
 *               value: { type: number }
 *               minSpend: { type: number }
 *               description: { type: string }
 *               active: { type: boolean }
 *               expiresAt: { type: string, format: date-time }
 *     responses:
 *       201: { description: Coupon created }
 *       401: { description: Unauthorized }
 */
router.post('/admin/coupons', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: couponSchema }), controller.createCoupon);

/**
 * @swagger
 * /api/v1/orders/admin/coupons/{id}:
 *   put:
 *     summary: Update a coupon (admin)
 *     tags: [Coupons]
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
 *               code: { type: string }
 *               type: { type: string, enum: [PERCENT, FIXED] }
 *               value: { type: number }
 *               minSpend: { type: number }
 *               description: { type: string }
 *               active: { type: boolean }
 *               expiresAt: { type: string, format: date-time }
 *     responses:
 *       200: { description: Coupon updated }
 *       401: { description: Unauthorized }
 */
router.put('/admin/coupons/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: couponSchema }), controller.updateCoupon);

/**
 * @swagger
 * /api/v1/orders/admin/coupons/{id}:
 *   delete:
 *     summary: Delete a coupon (admin)
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Coupon deleted }
 *       401: { description: Unauthorized }
 */
router.delete('/admin/coupons/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.deleteCoupon);

export default router;
