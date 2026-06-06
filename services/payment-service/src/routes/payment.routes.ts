import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { authMiddleware, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new PaymentController();

const createSchema = Joi.object({
  orderId: Joi.string().required(),
  amount: Joi.number().positive().required(),
  currency: Joi.string().default('USD'),
  provider: Joi.string().required()
});

/**
 * @swagger
 * /api/v1/payments:
 *   get:
 *     summary: List user payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Payments list returned }
 *       401: { description: Unauthorized }
 */
router.get('/', authMiddleware(), controller.listPayments);
/**
 * @swagger
 * /api/v1/payments/{id}:
 *   get:
 *     summary: Get a payment by ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Payment returned }
 *       404: { description: Payment not found }
 *       401: { description: Unauthorized }
 */
router.get('/:id', authMiddleware(), controller.getPayment);
/**
 * @swagger
 * /api/v1/payments:
 *   post:
 *     summary: Create a payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               orderId: { type: string }
 *               amount: { type: number }
 *               currency: { type: string, default: USD }
 *               provider: { type: string }
 *     responses:
 *       201: { description: Payment created }
 *       401: { description: Unauthorized }
 */
router.post('/', authMiddleware(), validateRequest({ body: createSchema }), controller.createPayment);
/**
 * @swagger
 * /api/v1/payments/{id}/refund:
 *   post:
 *     summary: Refund a payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Refund processed }
 *       401: { description: Unauthorized }
 */
router.post('/:id/refund', authMiddleware(), controller.refundPayment);

export default router;
