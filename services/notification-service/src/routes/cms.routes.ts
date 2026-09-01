import { Router } from 'express';
import { CmsController } from '../controllers/cms.controller';
import { authWithPermission } from '@boiferi/shared';

const router = Router();
const controller = new CmsController();

/**
 * @swagger
 * /api/v1/cms/media:
 *   get:
 *     summary: List all media
 *     tags: [CMS]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Media list returned }
 *       401: { description: Unauthorized }
 */
router.get('/media', authWithPermission('notifications'), controller.listMedia);

/**
 * @swagger
 * /api/v1/cms/media:
 *   post:
 *     summary: Upload media metadata (admin)
 *     tags: [CMS]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               filename: { type: string }
 *               url: { type: string }
 *               mimeType: { type: string }
 *               size: { type: integer }
 *               altText: { type: string }
 *     responses:
 *       201: { description: Media created }
 *       401: { description: Unauthorized }
 */
router.post('/media', authWithPermission('notifications'), controller.createMedia);

/**
 * @swagger
 * /api/v1/cms/media/{id}:
 *   delete:
 *     summary: Delete media (admin)
 *     tags: [CMS]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Media deleted }
 *       401: { description: Unauthorized }
 */
router.delete('/media/:id', authWithPermission('notifications'), controller.deleteMedia);

/**
 * @swagger
 * /api/v1/cms/{page}:
 *   get:
 *     summary: Get CMS page content
 *     tags: [CMS]
 *     parameters:
 *       - in: path
 *         name: page
 *         schema: { type: string }
 *         required: true
 *         description: Page key (e.g., homepage, about, contact)
 *     responses:
 *       200: { description: Page content returned }
 *       404: { description: Page not found }
 */
router.get('/:page', controller.getPage);

/**
 * @swagger
 * /api/v1/cms/{page}:
 *   put:
 *     summary: Update CMS page content (admin)
 *     tags: [CMS]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: page
 *         schema: { type: string }
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200: { description: Page updated }
 *       401: { description: Unauthorized }
 */
router.put('/:page', authWithPermission('notifications'), controller.updatePage);

export default router;
