import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import { authMiddleware, ROLES, validateRequest } from '@boiferi/shared';
import Joi from 'joi';

const router = Router();
const controller = new BookController();

const bookSchema = Joi.object({
  title: Joi.string().required(),
  isbn: Joi.string().required(),
  description: Joi.string().optional(),
  price: Joi.number().positive().required(),
  comparePrice: Joi.number().positive().optional(),
  stock: Joi.number().integer().min(0).optional(),
  pages: Joi.number().integer().optional(),
  language: Joi.string().optional(),
  authorId: Joi.string().required(),
  publisherId: Joi.string().required(),
  categoryId: Joi.string().required(),
  isFeatured: Joi.boolean().optional()
});

/**
 * @swagger
 * /api/v1/books:
 *   get:
 *     summary: List all books
 *     tags: [Books]
 *     responses:
 *       200: { description: Books list returned }
 */
router.get('/', controller.listBooks);
/**
 * @swagger
 * /api/v1/books/search:
 *   get:
 *     summary: Search books
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema: { type: string }
 *         description: Search query
 *     responses:
 *       200: { description: Search results returned }
 */
router.get('/search', controller.searchBooks);
/**
 * @swagger
 * /api/v1/books/{id}:
 *   get:
 *     summary: Get a book by ID
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Book returned }
 *       404: { description: Book not found }
 */
router.get('/:id', controller.getBook);
/**
 * @swagger
 * /api/v1/books:
 *   post:
 *     summary: Create a new book
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               isbn: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               comparePrice: { type: number }
 *               stock: { type: integer }
 *               pages: { type: integer }
 *               language: { type: string }
 *               authorId: { type: string }
 *               publisherId: { type: string }
 *               categoryId: { type: string }
 *               isFeatured: { type: boolean }
 *     responses:
 *       201: { description: Book created }
 *       401: { description: Unauthorized }
 */
router.post('/', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: bookSchema }), controller.createBook);
/**
 * @swagger
 * /api/v1/books/{id}:
 *   put:
 *     summary: Update a book
 *     tags: [Books]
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
 *               title: { type: string }
 *               isbn: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               comparePrice: { type: number }
 *               stock: { type: integer }
 *               pages: { type: integer }
 *               language: { type: string }
 *               authorId: { type: string }
 *               publisherId: { type: string }
 *               categoryId: { type: string }
 *               isFeatured: { type: boolean }
 *     responses:
 *       200: { description: Book updated }
 *       401: { description: Unauthorized }
 */
router.put('/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), validateRequest({ body: bookSchema }), controller.updateBook);
/**
 * @swagger
 * /api/v1/books/{id}:
 *   delete:
 *     summary: Delete a book
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Book deleted }
 *       401: { description: Unauthorized }
 */
router.delete('/:id', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.deleteBook);

/**
 * @swagger
 * /api/v1/books/{id}/similar:
 *   get:
 *     summary: Get similar books
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Similar books returned }
 *       404: { description: Book not found }
 */
router.get('/:id/similar', controller.getSimilarBooks);

/**
 * @swagger
 * /api/v1/books/authors:
 *   get:
 *     summary: List all authors
 *     tags: [Books]
 *     responses:
 *       200: { description: Authors list returned }
 */
router.get('/authors', controller.listAuthors);
/**
 * @swagger
 * /api/v1/books/authors:
 *   post:
 *     summary: Create a new author
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201: { description: Author created }
 *       401: { description: Unauthorized }
 */
router.post('/authors', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.createAuthor);
/**
 * @swagger
 * /api/v1/books/publishers:
 *   get:
 *     summary: List all publishers
 *     tags: [Books]
 *     responses:
 *       200: { description: Publishers list returned }
 */
router.get('/publishers', controller.listPublishers);
/**
 * @swagger
 * /api/v1/books/publishers:
 *   post:
 *     summary: Create a new publisher
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201: { description: Publisher created }
 *       401: { description: Unauthorized }
 */
router.post('/publishers', authMiddleware([ROLES.ADMIN, ROLES.SUPER_ADMIN]), controller.createPublisher);

export default router;
