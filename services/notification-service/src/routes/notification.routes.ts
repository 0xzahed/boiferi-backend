import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';
import { authMiddleware, ROLES, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new NotificationController();

const emailSchema = Joi.object({
  to: Joi.string().email().required(),
  subject: Joi.string().required(),
  text: Joi.string().optional(),
  html: Joi.string().optional()
});

/**
 * @swagger
 * /api/v1/notifications:
 *   get:
 *     summary: List user notifications
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Notifications returned }
 *       401: { description: Unauthorized }
 */
router.get('/', authMiddleware(), controller.listNotifications);
/**
 * @swagger
 * /api/v1/notifications/{id}/read:
 *   patch:
 *     summary: Mark a notification as read
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Notification marked as read }
 *       401: { description: Unauthorized }
 */
router.patch('/:id/read', authMiddleware(), controller.markAsRead);
/**
 * @swagger
 * /api/v1/notifications/email:
 *   post:
 *     summary: Send an email (admin only)
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               to: { type: string, format: email }
 *               subject: { type: string }
 *               text: { type: string }
 *               html: { type: string }
 *     responses:
 *       200: { description: Email sent }
 *       401: { description: Unauthorized }
 */
router.post('/email', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: emailSchema }), controller.sendEmail);
/**
 * @swagger
 * /api/v1/notifications/send:
 *   post:
 *     summary: Send a notification to a user
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId: { type: string }
 *               title: { type: string }
 *               body: { type: string }
 *               type: { type: string, enum: [EMAIL, SMS, PUSH] }
 *     responses:
 *       201: { description: Notification sent }
 *       401: { description: Unauthorized }
 */
router.post('/send', authMiddleware(), validateRequest({ body: Joi.object({ userId: Joi.string().required(), title: Joi.string().required(), body: Joi.string().required(), type: Joi.string().valid('EMAIL', 'SMS', 'PUSH').required() }) }), controller.sendNotification);

/**
 * @swagger
 * /api/v1/notifications/read-all:
 *   post:
 *     summary: Mark all notifications as read
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: All notifications marked as read }
 *       401: { description: Unauthorized }
 */
router.post('/read-all', authMiddleware(), controller.markAllAsRead);

/**
 * @swagger
 * /api/v1/notifications/{id}:
 *   delete:
 *     summary: Dismiss a notification
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Notification dismissed }
 *       401: { description: Unauthorized }
 */
router.delete('/:id', authMiddleware(), controller.dismissNotification);

export default router;
