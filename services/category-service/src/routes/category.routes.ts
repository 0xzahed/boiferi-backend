import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { authMiddleware, ROLES, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new CategoryController();

const categorySchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().required(),
  description: Joi.string().optional(),
  imageUrl: Joi.string().optional(),
  parentId: Joi.string().optional(),
  isActive: Joi.boolean().optional(),
  displayOrder: Joi.number().integer().optional()
});

/**
 * @swagger
 * /api/v1/categories:
 *   get:
 *     summary: List all categories
 *     tags: [Categories]
 *     responses:
 *       200: { description: Categories list returned }
 */
router.get('/', controller.listCategories);
/**
 * @swagger
 * /api/v1/categories/{id}:
 *   get:
 *     summary: Get a category by ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Category returned }
 *       404: { description: Category not found }
 */
router.get('/:id', controller.getCategory);
/**
 * @swagger
 * /api/v1/categories:
 *   post:
 *     summary: Create a new category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               slug: { type: string }
 *               description: { type: string }
 *               imageUrl: { type: string }
 *               parentId: { type: string }
 *               isActive: { type: boolean }
 *               displayOrder: { type: integer }
 *     responses:
 *       201: { description: Category created }
 *       401: { description: Unauthorized }
 */
router.post('/', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: categorySchema }), controller.createCategory);
/**
 * @swagger
 * /api/v1/categories/{id}:
 *   put:
 *     summary: Update a category
 *     tags: [Categories]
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
 *               name: { type: string }
 *               slug: { type: string }
 *               description: { type: string }
 *               imageUrl: { type: string }
 *               parentId: { type: string }
 *               isActive: { type: boolean }
 *               displayOrder: { type: integer }
 *     responses:
 *       200: { description: Category updated }
 *       401: { description: Unauthorized }
 */
router.put('/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: categorySchema }), controller.updateCategory);
/**
 * @swagger
 * /api/v1/categories/{id}:
 *   delete:
 *     summary: Delete a category
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Category deleted }
 *       401: { description: Unauthorized }
 */
router.delete('/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.deleteCategory);

export default router;
