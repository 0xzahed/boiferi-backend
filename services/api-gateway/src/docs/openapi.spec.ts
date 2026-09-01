const bearerAuth = [{ bearerAuth: [] }];
const idParam = (name = 'id') => ({ in: 'path', name, schema: { type: 'string' }, required: true });

export const openapiPaths: Record<string, any> = {
  '/api/v1/auth/register': {
    post: { summary: 'Register a new user', tags: ['Auth'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { email: { type: 'string', format: 'email' }, password: { type: 'string', minLength: 6 }, firstName: { type: 'string' }, lastName: { type: 'string' } } } } } }, responses: { 201: { description: 'User registered successfully' }, 400: { description: 'Validation error' }, 409: { description: 'Email already exists' } } }
  },
  '/api/v1/auth/login': {
    post: { summary: 'Login with email and password', tags: ['Auth'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { email: { type: 'string' }, password: { type: 'string' } } } } } }, responses: { 200: { description: 'Login successful, returns tokens' }, 401: { description: 'Invalid credentials' } } }
  },
  '/api/v1/auth/logout': {
    post: { summary: 'Logout user', tags: ['Auth'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { refreshToken: { type: 'string' } } } } } }, responses: { 200: { description: 'Logout successful' } } }
  },
  '/api/v1/auth/refresh-token': {
    post: { summary: 'Refresh access token', tags: ['Auth'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { refreshToken: { type: 'string' } } } } } }, responses: { 200: { description: 'New tokens issued' }, 401: { description: 'Invalid refresh token' } } }
  },
  '/api/v1/auth/forgot-password': {
    post: { summary: 'Request password reset email', tags: ['Auth'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { email: { type: 'string', format: 'email' } } } } } }, responses: { 200: { description: 'Reset email sent' } } }
  },
  '/api/v1/auth/reset-password': {
    post: { summary: 'Reset password with token', tags: ['Auth'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { token: { type: 'string' }, password: { type: 'string', minLength: 6 } } } } } }, responses: { 200: { description: 'Password reset successful' }, 400: { description: 'Invalid or expired token' } } }
  },
  '/api/v1/auth/verify': {
    post: { summary: 'Verify access token validity', tags: ['Auth'], responses: { 200: { description: 'Token is valid' }, 401: { description: 'Token invalid or expired' } } }
  },
  '/api/v1/auth/change-password': {
    post: { summary: 'Change user password', tags: ['Auth'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { currentPassword: { type: 'string' }, newPassword: { type: 'string', minLength: 6 } } } } } }, responses: { 200: { description: 'Password changed' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/auth/me': {
    get: { summary: 'Get current authenticated user', tags: ['Auth'], security: bearerAuth, responses: { 200: { description: 'User returned' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/auth/admin/users': {
    get: { summary: 'List all users (admin)', tags: ['Auth'], security: bearerAuth, responses: { 200: { description: 'Users list returned' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/auth/admin/users/{id}': {
    get: { summary: 'Get a user by ID (admin)', tags: ['Auth'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'User returned' }, 401: { description: 'Unauthorized' } } },
    patch: { summary: 'Update a user (admin)', tags: ['Auth'], security: bearerAuth, parameters: [idParam()], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { role: { type: 'string' }, isActive: { type: 'boolean' } } } } } }, responses: { 200: { description: 'User updated' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/auth/admin/users/{id}/status': {
    patch: { summary: 'Toggle user active status (admin)', tags: ['Auth'], security: bearerAuth, parameters: [idParam()], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { isActive: { type: 'boolean' } } } } } }, responses: { 200: { description: 'Status updated' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/users/profile': {
    get: { summary: 'Get current user profile', tags: ['Users'], security: bearerAuth, responses: { 200: { description: 'Profile returned' }, 401: { description: 'Unauthorized' } } },
    put: { summary: 'Update user profile', tags: ['Users'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { firstName: { type: 'string' }, lastName: { type: 'string' }, phone: { type: 'string' }, bio: { type: 'string' } } } } } }, responses: { 200: { description: 'Profile updated' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/users/addresses': {
    get: { summary: 'Get user addresses', tags: ['Users'], security: bearerAuth, responses: { 200: { description: 'Addresses returned' }, 401: { description: 'Unauthorized' } } },
    post: { summary: 'Add a new address', tags: ['Users'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { label: { type: 'string' }, address: { type: 'string' }, city: { type: 'string' }, country: { type: 'string' }, zipCode: { type: 'string' }, isDefault: { type: 'boolean' } } } } } }, responses: { 201: { description: 'Address created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/users/addresses/{id}': {
    put: { summary: 'Update an address', tags: ['Users'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Address updated' }, 401: { description: 'Unauthorized' } } },
    delete: { summary: 'Delete an address', tags: ['Users'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Address deleted' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/users/wishlist': {
    get: { summary: 'Get user wishlist', tags: ['Users'], security: bearerAuth, responses: { 200: { description: 'Wishlist returned' }, 401: { description: 'Unauthorized' } } },
    post: { summary: 'Add a book to wishlist', tags: ['Users'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { bookId: { type: 'string' } } } } } }, responses: { 201: { description: 'Added to wishlist' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/users/wishlist/{bookId}': {
    delete: { summary: 'Remove a book from wishlist', tags: ['Users'], security: bearerAuth, parameters: [idParam('bookId')], responses: { 200: { description: 'Removed from wishlist' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/books': {
    get: { summary: 'List all books', tags: ['Books'], responses: { 200: { description: 'Books list returned' } } },
    post: { summary: 'Create a new book', tags: ['Books'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { title: { type: 'string' }, isbn: { type: 'string' }, description: { type: 'string' }, price: { type: 'number' }, stock: { type: 'integer' }, categoryId: { type: 'string' }, isFeatured: { type: 'boolean' } } } } } }, responses: { 201: { description: 'Book created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/books/search': {
    get: { summary: 'Search books', tags: ['Books'], parameters: [{ in: 'query', name: 'q', schema: { type: 'string' } }], responses: { 200: { description: 'Search results returned' } } }
  },
  '/api/v1/books/authors': {
    get: { summary: 'List all authors', tags: ['Books'], responses: { 200: { description: 'Authors returned' } } },
    post: { summary: 'Create a new author', tags: ['Books'], security: bearerAuth, responses: { 201: { description: 'Author created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/books/publishers': {
    get: { summary: 'List all publishers', tags: ['Books'], responses: { 200: { description: 'Publishers returned' } } },
    post: { summary: 'Create a new publisher', tags: ['Books'], security: bearerAuth, responses: { 201: { description: 'Publisher created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/books/{id}': {
    get: { summary: 'Get a book by ID', tags: ['Books'], parameters: [idParam()], responses: { 200: { description: 'Book returned' }, 404: { description: 'Not found' } } },
    put: { summary: 'Update a book', tags: ['Books'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Book updated' }, 401: { description: 'Unauthorized' } } },
    delete: { summary: 'Delete a book', tags: ['Books'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Book deleted' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/books/{id}/similar': {
    get: { summary: 'Get similar books', tags: ['Books'], parameters: [idParam()], responses: { 200: { description: 'Similar books returned' } } }
  },
  '/api/v1/categories': {
    get: { summary: 'List all categories', tags: ['Categories'], responses: { 200: { description: 'Categories returned' } } },
    post: { summary: 'Create a category', tags: ['Categories'], security: bearerAuth, responses: { 201: { description: 'Category created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/categories/{id}': {
    get: { summary: 'Get a category by ID', tags: ['Categories'], parameters: [idParam()], responses: { 200: { description: 'Category returned' }, 404: { description: 'Not found' } } },
    put: { summary: 'Update a category', tags: ['Categories'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Category updated' }, 401: { description: 'Unauthorized' } } },
    delete: { summary: 'Delete a category', tags: ['Categories'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Category deleted' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/cart': {
    get: { summary: "Get current user's cart", tags: ['Cart'], security: bearerAuth, responses: { 200: { description: 'Cart returned' }, 401: { description: 'Unauthorized' } } },
    delete: { summary: 'Clear the cart', tags: ['Cart'], security: bearerAuth, responses: { 200: { description: 'Cart cleared' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/cart/items': {
    post: { summary: 'Add item to cart', tags: ['Cart'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { bookId: { type: 'string' }, quantity: { type: 'integer' }, unitPrice: { type: 'number' } } } } } }, responses: { 201: { description: 'Item added' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/cart/items/{bookId}': {
    put: { summary: 'Update cart item quantity', tags: ['Cart'], security: bearerAuth, parameters: [idParam('bookId')], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { quantity: { type: 'integer' } } } } } }, responses: { 200: { description: 'Item updated' }, 401: { description: 'Unauthorized' } } },
    delete: { summary: 'Remove item from cart', tags: ['Cart'], security: bearerAuth, parameters: [idParam('bookId')], responses: { 200: { description: 'Item removed' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/orders': {
    get: { summary: 'List user orders', tags: ['Orders'], security: bearerAuth, responses: { 200: { description: 'Orders returned' }, 401: { description: 'Unauthorized' } } },
    post: { summary: 'Create a new order', tags: ['Orders'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { items: { type: 'array', items: { type: 'object' } }, shippingAddress: { type: 'object' }, notes: { type: 'string' } } } } } }, responses: { 201: { description: 'Order created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/orders/{id}': {
    get: { summary: 'Get an order by ID', tags: ['Orders'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Order returned' }, 404: { description: 'Not found' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/orders/{id}/status': {
    patch: { summary: 'Update order status', tags: ['Orders'], security: bearerAuth, parameters: [idParam()], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { status: { type: 'string' }, note: { type: 'string' } } } } } }, responses: { 200: { description: 'Status updated' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/orders/coupons/validate': {
    post: { summary: 'Validate a coupon code', tags: ['Coupons'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { code: { type: 'string' }, amount: { type: 'number' } } } } } }, responses: { 200: { description: 'Coupon valid' }, 400: { description: 'Invalid coupon' } } }
  },
  '/api/v1/orders/admin/coupons': {
    get: { summary: 'List all coupons (admin)', tags: ['Coupons'], security: bearerAuth, responses: { 200: { description: 'Coupons returned' }, 401: { description: 'Unauthorized' } } },
    post: { summary: 'Create a new coupon (admin)', tags: ['Coupons'], security: bearerAuth, responses: { 201: { description: 'Coupon created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/orders/admin/coupons/{id}': {
    put: { summary: 'Update a coupon (admin)', tags: ['Coupons'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Coupon updated' }, 401: { description: 'Unauthorized' } } },
    delete: { summary: 'Delete a coupon (admin)', tags: ['Coupons'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Coupon deleted' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/payments': {
    get: { summary: 'List user payments', tags: ['Payments'], security: bearerAuth, responses: { 200: { description: 'Payments returned' }, 401: { description: 'Unauthorized' } } },
    post: { summary: 'Create a payment', tags: ['Payments'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { orderId: { type: 'string' }, amount: { type: 'number' }, currency: { type: 'string' }, provider: { type: 'string' } } } } } }, responses: { 201: { description: 'Payment created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/payments/{id}': {
    get: { summary: 'Get a payment by ID', tags: ['Payments'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Payment returned' }, 404: { description: 'Not found' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/payments/{id}/refund': {
    post: { summary: 'Refund a payment', tags: ['Payments'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Refund processed' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/reviews': {
    post: { summary: 'Create a book review', tags: ['Reviews'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { bookId: { type: 'string' }, rating: { type: 'integer', minimum: 1, maximum: 5 }, title: { type: 'string' }, content: { type: 'string' } } } } } }, responses: { 201: { description: 'Review created' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/reviews/{id}': {
    put: { summary: 'Update a review', tags: ['Reviews'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Review updated' }, 401: { description: 'Unauthorized' } } },
    delete: { summary: 'Delete a review', tags: ['Reviews'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Review deleted' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/reviews/book/{bookId}': {
    get: { summary: 'List reviews for a book', tags: ['Reviews'], parameters: [idParam('bookId')], responses: { 200: { description: 'Reviews returned' } } }
  },
  '/api/v1/reviews/book/{bookId}/average': {
    get: { summary: 'Get average rating for a book', tags: ['Reviews'], parameters: [idParam('bookId')], responses: { 200: { description: 'Average rating returned' } } }
  },
  '/api/v1/reviews/admin/reviews': {
    get: { summary: 'List all reviews for moderation (admin)', tags: ['Reviews'], security: bearerAuth, responses: { 200: { description: 'Reviews returned' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/reviews/admin/reviews/{id}/status': {
    patch: { summary: 'Update review moderation status (admin)', tags: ['Reviews'], security: bearerAuth, parameters: [idParam()], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { status: { type: 'string', enum: ['pending', 'approved', 'flagged'] } } } } } }, responses: { 200: { description: 'Status updated' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/notifications': {
    get: { summary: 'List user notifications', tags: ['Notifications'], security: bearerAuth, responses: { 200: { description: 'Notifications returned' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/notifications/{id}/read': {
    patch: { summary: 'Mark a notification as read', tags: ['Notifications'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Marked as read' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/notifications/{id}': {
    delete: { summary: 'Dismiss a notification', tags: ['Notifications'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Dismissed' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/notifications/email': {
    post: { summary: 'Send an email (admin)', tags: ['Notifications'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { to: { type: 'string' }, subject: { type: 'string' }, text: { type: 'string' } } } } } }, responses: { 200: { description: 'Email sent' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/notifications/send': {
    post: { summary: 'Send a notification to a user', tags: ['Notifications'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { userId: { type: 'string' }, title: { type: 'string' }, body: { type: 'string' }, type: { type: 'string', enum: ['EMAIL', 'SMS', 'PUSH'] } } } } } }, responses: { 201: { description: 'Notification sent' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/notifications/read-all': {
    post: { summary: 'Mark all notifications as read', tags: ['Notifications'], security: bearerAuth, responses: { 200: { description: 'All marked as read' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/contact': {
    get: { summary: 'List all contact submissions (admin)', tags: ['Contact'], security: bearerAuth, responses: { 200: { description: 'Contacts returned' }, 401: { description: 'Unauthorized' } } },
    post: { summary: 'Submit a contact form', tags: ['Contact'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { name: { type: 'string' }, email: { type: 'string', format: 'email' }, subject: { type: 'string' }, message: { type: 'string' } } } } } }, responses: { 201: { description: 'Contact submitted' }, 400: { description: 'Validation error' } } }
  },
  '/api/v1/contact/{id}/read': {
    patch: { summary: 'Mark contact as read (admin)', tags: ['Contact'], security: bearerAuth, parameters: [idParam()], responses: { 200: { description: 'Marked as read' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/cms/{page}': {
    get: { summary: 'Get CMS page content', tags: ['CMS'], parameters: [idParam('page')], responses: { 200: { description: 'Page content returned' }, 404: { description: 'Page not found' } } },
    put: { summary: 'Update CMS page content (admin)', tags: ['CMS'], security: bearerAuth, parameters: [idParam('page')], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object' } } } }, responses: { 200: { description: 'Page updated' }, 401: { description: 'Unauthorized' } } }
  },
  '/api/v1/cms/media': {
    get: { summary: 'List all media', tags: ['CMS'], security: bearerAuth, responses: { 200: { description: 'Media returned' }, 401: { description: 'Unauthorized' } } },
    post: { summary: 'Upload media metadata (admin)', tags: ['CMS'], security: bearerAuth, requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { filename: { type: 'string' }, url: { type: 'string' }, mimeType: { type: 'string' }, size: { type: 'integer' } } } } } }, responses: { 201: { description: 'Media created' }, 401: { description: 'Unauthorized' } } }
  }
};

export const openapiTags = [
  { name: 'Auth', description: 'Authentication & authorization' },
  { name: 'Users', description: 'User profile & management' },
  { name: 'Books', description: 'Book catalog' },
  { name: 'Categories', description: 'Book categories' },
  { name: 'Cart', description: 'Shopping cart' },
  { name: 'Orders', description: 'Order management' },
  { name: 'Coupons', description: 'Coupon management' },
  { name: 'Payments', description: 'Payment processing' },
  { name: 'Reviews', description: 'Book reviews' },
  { name: 'Notifications', description: 'User notifications' },
  { name: 'Contact', description: 'Contact form' },
  { name: 'CMS', description: 'Content management' }
];
