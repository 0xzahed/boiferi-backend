import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authMiddleware, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new UserController();

const profileSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional().allow(''),
  firstName: Joi.string().min(2).max(50).optional(),
  lastName: Joi.string().min(2).max(50).optional(),
  phone: Joi.string().optional(),
  dateOfBirth: Joi.date().optional(),
  bio: Joi.string().max(500).optional()
});

const addressSchema = Joi.object({
  label: Joi.string().required(),
  fullName: Joi.string().required(),
  address: Joi.string().required(),
  line1: Joi.string().optional(),
  line2: Joi.string().optional().allow(''),
  city: Joi.string().required(),
  state: Joi.string().required(),
  country: Joi.string().required(),
  zipCode: Joi.string().required(),
  phone: Joi.string().optional().allow(''),
  isDefault: Joi.boolean().optional()
});

/**
 * @swagger
 * /api/v1/users/profile:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: User profile returned }
 *       401: { description: Unauthorized }
 */
router.get('/profile', authMiddleware(), controller.getProfile);
/**
 * @swagger
 * /api/v1/users/profile:
 *   put:
 *     summary: Update user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName: { type: string }
 *               lastName: { type: string }
 *               phone: { type: string }
 *               dateOfBirth: { type: string, format: date }
 *               bio: { type: string }
 *     responses:
 *       200: { description: Profile updated }
 *       401: { description: Unauthorized }
 */
router.put('/profile', authMiddleware(), validateRequest({ body: profileSchema }), controller.updateProfile);
/**
 * @swagger
 * /api/v1/users/addresses:
 *   get:
 *     summary: Get user addresses
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Addresses list returned }
 *       401: { description: Unauthorized }
 */
router.get('/addresses', authMiddleware(), controller.getAddresses);
/**
 * @swagger
 * /api/v1/users/addresses:
 *   post:
 *     summary: Add a new address
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               label: { type: string }
 *               address: { type: string }
 *               city: { type: string }
 *               state: { type: string }
 *               country: { type: string }
 *               zipCode: { type: string }
 *               isDefault: { type: boolean }
 *     responses:
 *       201: { description: Address created }
 *       401: { description: Unauthorized }
 */
router.post('/addresses', authMiddleware(), validateRequest({ body: addressSchema }), controller.createAddress);
/**
 * @swagger
 * /api/v1/users/addresses/{id}:
 *   put:
 *     summary: Update an address
 *     tags: [Users]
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
 *               label: { type: string }
 *               address: { type: string }
 *               city: { type: string }
 *               state: { type: string }
 *               country: { type: string }
 *               zipCode: { type: string }
 *               isDefault: { type: boolean }
 *     responses:
 *       200: { description: Address updated }
 *       401: { description: Unauthorized }
 */
router.put('/addresses/:id', authMiddleware(), validateRequest({ body: addressSchema }), controller.updateAddress);
/**
 * @swagger
 * /api/v1/users/addresses/{id}:
 *   delete:
 *     summary: Delete an address
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Address deleted }
 *       401: { description: Unauthorized }
 */
router.delete('/addresses/:id', authMiddleware(), controller.deleteAddress);
/**
 * @swagger
 * /api/v1/users/wishlist:
 *   get:
 *     summary: Get user wishlist
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Wishlist returned }
 *       401: { description: Unauthorized }
 */
router.get('/wishlist', authMiddleware(), controller.getWishlist);
/**
 * @swagger
 * /api/v1/users/wishlist:
 *   post:
 *     summary: Add a book to wishlist
 *     tags: [Users]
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
 *     responses:
 *       201: { description: Book added to wishlist }
 *       401: { description: Unauthorized }
 */
router.post('/wishlist', authMiddleware(), validateRequest({ body: Joi.object({ bookId: Joi.string().required() }) }), controller.addToWishlist);
/**
 * @swagger
 * /api/v1/users/wishlist/{bookId}:
 *   delete:
 *     summary: Remove a book from wishlist
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookId
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Book removed from wishlist }
 *       401: { description: Unauthorized }
 */
router.delete('/wishlist/:bookId', authMiddleware(), controller.removeFromWishlist);

/**
 * @swagger
 * /api/v1/users/preferences:
 *   get:
 *     summary: Get user preferences
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Preferences returned }
 *       401: { description: Unauthorized }
 */
router.get('/preferences', authMiddleware(), controller.getPreferences);

/**
 * @swagger
 * /api/v1/users/preferences:
 *   patch:
 *     summary: Update user preferences
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               favoriteGenres: { type: array, items: { type: string } }
 *               languages: { type: array, items: { type: string } }
 *               readingGoal: { type: integer }
 *     responses:
 *       200: { description: Preferences updated }
 *       401: { description: Unauthorized }
 */
router.patch('/preferences', authMiddleware(), controller.updatePreferences);

export default router;
