import { Router } from 'express';
import { ContactController } from '../controllers/contact.controller';
import { authMiddleware, ROLES, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new ContactController();

const contactSchema = Joi.object({
  name: Joi.string().max(100).required(),
  email: Joi.string().email().required(),
  subject: Joi.string().max(200).required(),
  message: Joi.string().max(5000).required()
});

/**
 * @swagger
 * /api/v1/contact:
 *   post:
 *     summary: Submit a contact form
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string, maxLength: 100 }
 *               email: { type: string, format: email }
 *               subject: { type: string, maxLength: 200 }
 *               message: { type: string, maxLength: 5000 }
 *     responses:
 *       201: { description: Contact submitted }
 *       400: { description: Validation error }
 */
router.post('/', validateRequest({ body: contactSchema }), controller.submitContact);

/**
 * @swagger
 * /api/v1/contact:
 *   get:
 *     summary: List all contact submissions (admin)
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Contacts list returned }
 *       401: { description: Unauthorized }
 */
router.get('/', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.listContacts);

/**
 * @swagger
 * /api/v1/contact/{id}/read:
 *   patch:
 *     summary: Mark contact as read (admin)
 *     tags: [Contact]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Marked as read }
 *       401: { description: Unauthorized }
 */
router.patch('/:id/read', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.markAsRead);

export default router;
