/**
 * Auto-generated OpenAPI path definitions for the API Gateway.
 * Run: node scripts/extract-swagger.js
 */

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string, format: email }
 *               password: { type: string, minLength: 6 }
 *               firstName: { type: string }
 *               lastName: { type: string }
 *     responses:
 *       201: { description: User registered successfully }
 *       400: { description: Validation error }
 *       409: { description: Email already exists }
 */

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Login with email and password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string, format: email }
 *               password: { type: string }
 *     responses:
 *       200: { description: Login successful, returns tokens }
 *       401: { description: Invalid credentials }
 */

/**
 * @swagger
 * /api/v1/auth/logout:
 *   post:
 *     summary: Logout user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200: { description: Logout successful }
 */

/**
 * @swagger
 * /api/v1/auth/refresh-token:
 *   post:
 *     summary: Refresh access token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       200: { description: New tokens issued }
 *       401: { description: Invalid refresh token }
 */

/**
 * @swagger
 * /api/v1/auth/forgot-password:
 *   post:
 *     summary: Request password reset email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string, format: email }
 *     responses:
 *       200: { description: Reset email sent }
 */

/**
 * @swagger
 * /api/v1/auth/reset-password:
 *   post:
 *     summary: Reset password with token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token: { type: string }
 *               password: { type: string, minLength: 6 }
 *     responses:
 *       200: { description: Password reset successful }
 *       400: { description: Invalid or expired token }
 */

/**
 * @swagger
 * /api/v1/auth/verify:
 *   post:
 *     summary: Verify access token validity
 *     tags: [Auth]
 *     responses:
 *       200: { description: Token is valid }
 *       401: { description: Token is invalid or expired }
 */

/**
 * @swagger
 * /api/v1/auth/change-password:
 *   post:
 *     summary: Change user password
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               currentPassword: { type: string }
 *               newPassword: { type: string, minLength: 6 }
 *     responses:
 *       200: { description: Password changed successfully }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/auth/me:
 *   get:
 *     summary: Get current authenticated user
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: User returned }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/auth/admin/users:
 *   get:
 *     summary: List all users (admin)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Users list returned }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/auth/admin/users/{id}:
 *   get:
 *     summary: Get a user by ID (admin)
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: User returned }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/auth/admin/users/{id}:
 *   patch:
 *     summary: Update a user (admin)
 *     tags: [Auth]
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
 *               role: { type: string }
 *               isActive: { type: boolean }
 *     responses:
 *       200: { description: User updated }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/auth/admin/users/{id}/status:
 *   patch:
 *     summary: Toggle user active status (admin)
 *     tags: [Auth]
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
 *               isActive: { type: boolean }
 *     responses:
 *       200: { description: Status updated }
 *       401: { description: Unauthorized }
 */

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

/**
 * @swagger
 * /api/v1/books:
 *   get:
 *     summary: List all books
 *     tags: [Books]
 *     responses:
 *       200: { description: Books list returned }
 */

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

/**
 * @swagger
 * /api/v1/books/authors:
 *   get:
 *     summary: List all authors
 *     tags: [Books]
 *     responses:
 *       200: { description: Authors list returned }
 */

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

/**
 * @swagger
 * /api/v1/books/publishers:
 *   get:
 *     summary: List all publishers
 *     tags: [Books]
 *     responses:
 *       200: { description: Publishers list returned }
 */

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

/**
 * @swagger
 * /api/v1/categories:
 *   get:
 *     summary: List all categories
 *     tags: [Categories]
 *     responses:
 *       200: { description: Categories list returned }
 */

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

/**
 * @swagger
 * /api/v1/orders/coupons/validate:
 *   post:
 *     summary: Validate a coupon code
 *     tags: [Coupons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code: { type: string }
 *               amount: { type: number }
 *     responses:
 *       200: { description: Coupon valid }
 *       400: { description: Invalid coupon }
 */

/**
 * @swagger
 * /api/v1/orders/admin/coupons:
 *   get:
 *     summary: List all coupons (admin)
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Coupons list returned }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/orders/admin/coupons:
 *   post:
 *     summary: Create a new coupon (admin)
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code: { type: string }
 *               type: { type: string, enum: [PERCENT, FIXED] }
 *               value: { type: number }
 *               minSpend: { type: number }
 *               description: { type: string }
 *               active: { type: boolean }
 *               expiresAt: { type: string, format: date-time }
 *     responses:
 *       201: { description: Coupon created }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/orders/admin/coupons/{id}:
 *   put:
 *     summary: Update a coupon (admin)
 *     tags: [Coupons]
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
 *               code: { type: string }
 *               type: { type: string, enum: [PERCENT, FIXED] }
 *               value: { type: number }
 *               minSpend: { type: number }
 *               description: { type: string }
 *               active: { type: boolean }
 *               expiresAt: { type: string, format: date-time }
 *     responses:
 *       200: { description: Coupon updated }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/orders/admin/coupons/{id}:
 *   delete:
 *     summary: Delete a coupon (admin)
 *     tags: [Coupons]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Coupon deleted }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/payments:
 *   get:
 *     summary: List user payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Payments list returned }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/payments/{id}:
 *   get:
 *     summary: Get a payment by ID
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Payment returned }
 *       404: { description: Payment not found }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/payments:
 *   post:
 *     summary: Create a payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               orderId: { type: string }
 *               amount: { type: number }
 *               currency: { type: string, default: USD }
 *               provider: { type: string }
 *     responses:
 *       201: { description: Payment created }
 *       401: { description: Unauthorized }
 */

/**
 * @swagger
 * /api/v1/payments/{id}/refund:
 *   post:
 *     summary: Refund a payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema: { type: string }
 *         required: true
 *     responses:
 *       200: { description: Refund processed }
 *       401: { description: Unauthorized }
 */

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
