import { Router } from 'express';
import { OrderController } from '../controllers/order.controller';
import { authMiddleware, validateRequest, authWithPermission } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new OrderController();

const createSchema = Joi.object({
  userId: Joi.string().optional(),
  items: Joi.array().items(Joi.object({ bookId: Joi.string().required(), title: Joi.string().required(), quantity: Joi.number().integer().min(1).required(), unitPrice: Joi.number().positive().required() })).min(1).required(),
  shippingAddress: Joi.object().required(),
  billingAddress: Joi.object().required(),
  notes: Joi.string().optional()
});

/**
 * @swagger
 * /api/v1/orders:
 *   get:
 *     summary: List user orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Orders list returned }
 *       401: { description: Unauthorized }
 */
router.get('/', authMiddleware(), controller.listOrders);
/**
 * @swagger
 * /api/v1/orders/{id}:
 *   get:
 *     summary: Get an order by ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Order returned }
 *       404: { description: Order not found }
 *       401: { description: Unauthorized }
 */
router.get('/:id', authMiddleware(), controller.getOrder);
/**
 * @swagger
 * /api/v1/orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     bookId: { type: string }
 *                     title: { type: string }
 *                     quantity: { type: integer }
 *                     unitPrice: { type: number }
 *               shippingAddress: { type: object }
 *               billingAddress: { type: object }
 *               notes: { type: string }
 *     responses:
 *       201: { description: Order created }
 *       401: { description: Unauthorized }
 */
router.post('/', authMiddleware(), validateRequest({ body: createSchema }), controller.createOrder);
/**
 * @swagger
 * /api/v1/orders/{id}/status:
 *   patch:
 *     summary: Update order status
 *     tags: [Orders]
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
 *               status: { type: string }
 *               note: { type: string }
 *     responses:
 *       200: { description: Status updated }
 *       401: { description: Unauthorized }
 */
router.patch('/:id/status', authWithPermission('orders'), validateRequest({ body: Joi.object({ status: Joi.string().required(), note: Joi.string().optional() }) }), controller.updateStatus);

export default router;
