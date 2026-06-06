import { Router } from 'express';
import { ReviewController } from '../controllers/review.controller';
import { authMiddleware, ROLES, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new ReviewController();

const reviewSchema = Joi.object({
  bookId: Joi.string().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  title: Joi.string().optional(),
  content: Joi.string().optional()
});

/**
 * @swagger
 * /api/v1/reviews/book/{bookId}:
 *   get:
 *     summary: List reviews for a book
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: bookId
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Reviews returned }
 */
router.get('/book/:bookId', controller.listByBook);
/**
 * @swagger
 * /api/v1/reviews/book/{bookId}/average:
 *   get:
 *     summary: Get average rating for a book
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: bookId
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Average rating returned }
 */
router.get('/book/:bookId/average', controller.getAverageRating);
/**
 * @swagger
 * /api/v1/reviews:
 *   post:
 *     summary: Create a book review
 *     tags: [Reviews]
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
 *               rating: { type: integer, minimum: 1, maximum: 5 }
 *               title: { type: string }
 *               content: { type: string }
 *     responses:
 *       201: { description: Review created }
 *       401: { description: Unauthorized }
 */
router.post('/', authMiddleware(), validateRequest({ body: reviewSchema }), controller.createReview);
/**
 * @swagger
 * /api/v1/reviews/{id}:
 *   put:
 *     summary: Update a review
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Review updated }
 *       401: { description: Unauthorized }
 */
router.put('/:id', authMiddleware(), controller.updateReview);
/**
 * @swagger
 * /api/v1/reviews/{id}:
 *   delete:
 *     summary: Delete a review
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Review deleted }
 *       401: { description: Unauthorized }
 */
router.delete('/:id', authMiddleware(), controller.deleteReview);

/**
 * @swagger
 * /api/v1/reviews/admin/reviews:
 *   get:
 *     summary: List all reviews for moderation (admin)
 *     tags: [Reviews]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Reviews list returned }
 *       401: { description: Unauthorized }
 */
router.get('/admin/reviews', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.listAllReviews);

/**
 * @swagger
 * /api/v1/reviews/admin/reviews/{id}/status:
 *   patch:
 *     summary: Update review moderation status (admin)
 *     tags: [Reviews]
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
 *               status: { type: string, enum: [pending, approved, flagged] }
 *     responses:
 *       200: { description: Status updated }
 *       401: { description: Unauthorized }
 */
router.patch('/admin/reviews/:id/status', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: Joi.object({ status: Joi.string().valid('PENDING', 'APPROVED', 'FLAGGED').required() }) }), controller.updateReviewStatus);

export default router;
