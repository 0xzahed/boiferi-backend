import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import { authWithPermission } from '@boiferi/shared';
import { upload } from '../utils/upload';

const router = Router();
const controller = new BookController();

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
 * /api/v1/books/admin:
 *   get:
 *     summary: List all books for admin (includes inactive)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *     responses:
 *       200: { description: Books list returned }
 *       401: { description: Unauthorized }
 */
router.get('/admin', authWithPermission('books'), controller.adminListBooks);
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
router.post('/', authWithPermission('books'), upload.fields([{ name: 'coverImage', maxCount: 1 }, { name: 'pdf', maxCount: 1 }]), controller.createBook);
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
router.put('/:id', authWithPermission('books'), upload.fields([{ name: 'coverImage', maxCount: 1 }, { name: 'pdf', maxCount: 1 }]), controller.updateBook);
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
router.delete('/:id', authWithPermission('books'), controller.deleteBook);

/**
 * @swagger
 * /api/v1/books/{id}/stock:
 *   patch:
 *     summary: Update book stock/inventory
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
 *               quantity: { type: integer, required: true }
 *               lowStockThreshold: { type: integer }
 *     responses:
 *       200: { description: Stock updated }
 *       400: { description: Invalid quantity }
 *       401: { description: Unauthorized }
 *       404: { description: Book not found }
 */
router.patch('/:id/stock', authWithPermission('books'), controller.updateStock);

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
 *   post:
 *     summary: Create a new author
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201: { description: Author created }
 *       401: { description: Unauthorized }
 */
router.post('/authors', authWithPermission('books'), controller.createAuthor);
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
router.post('/publishers', authWithPermission('books'), controller.createPublisher);

/**
 * @swagger
 * /api/v1/books/{id}/adjust-stock:
 *   post:
 *     summary: Internal endpoint to adjust stock by delta (for inter-service use)
 *     tags: [Books]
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
 *               delta: { type: integer, required: true }
 *     responses:
 *       200: { description: Stock adjusted }
 *       404: { description: Book not found }
 */
router.post('/:id/adjust-stock', controller.adjustStock);

export default router;
