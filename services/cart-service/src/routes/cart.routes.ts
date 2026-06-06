import { Router } from 'express';
import { CartController } from '../controllers/cart.controller';
import { authMiddleware, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new CartController();

const itemSchema = Joi.object({
  bookId: Joi.string().required(),
  quantity: Joi.number().integer().min(1).required(),
  unitPrice: Joi.number().positive().required()
});

/**
 * @swagger
 * /api/v1/cart:
 *   get:
 *     summary: Get current user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Cart returned }
 *       401: { description: Unauthorized }
 */
router.get('/', authMiddleware(), controller.getCart);
/**
 * @swagger
 * /api/v1/cart/items:
 *   post:
 *     summary: Add item to cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               bookId: { type: string }
 *               quantity: { type: integer }
 *               unitPrice: { type: number }
 *     responses:
 *       201: { description: Item added }
 *       401: { description: Unauthorized }
 */
router.post('/items', authMiddleware(), validateRequest({ body: itemSchema }), controller.addItem);
/**
 * @swagger
 * /api/v1/cart/items/{bookId}:
 *   put:
 *     summary: Update cart item quantity
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookId
 *         schema: { type: string }
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity: { type: integer }
 *     responses:
 *       200: { description: Item updated }
 *       401: { description: Unauthorized }
 */
router.put('/items/:bookId', authMiddleware(), validateRequest({ body: Joi.object({ quantity: Joi.number().integer().min(1).required() }) }), controller.updateItem);
/**
 * @swagger
 * /api/v1/cart/items/{bookId}:
 *   delete:
 *     summary: Remove item from cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookId
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Item removed }
 *       401: { description: Unauthorized }
 */
router.delete('/items/:bookId', authMiddleware(), controller.removeItem);
/**
 * @swagger
 * /api/v1/cart:
 *   delete:
 *     summary: Clear the cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Cart cleared }
 *       401: { description: Unauthorized }
 */
router.delete('/', authMiddleware(), controller.clearCart);

export default router;
