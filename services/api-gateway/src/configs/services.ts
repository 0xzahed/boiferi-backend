export const serviceConfig = {
  auth: {
    target: process.env.AUTH_SERVICE_URL || 'http://localhost:4001',
    path: '/api/v1/auth',
    changeOrigin: true
  },
  user: {
    target: process.env.USER_SERVICE_URL || 'http://localhost:4002',
    path: '/api/v1/users',
    changeOrigin: true
  },
  book: {
    target: process.env.BOOK_SERVICE_URL || 'http://localhost:4003',
    path: '/api/v1/books',
    changeOrigin: true
  },
  category: {
    target: process.env.CATEGORY_SERVICE_URL || 'http://localhost:4004',
    path: '/api/v1/categories',
    changeOrigin: true
  },
  cart: {
    target: process.env.CART_SERVICE_URL || 'http://localhost:4005',
    path: '/api/v1/cart',
    changeOrigin: true
  },
  order: {
    target: process.env.ORDER_SERVICE_URL || 'http://localhost:4006',
    path: '/api/v1/orders',
    changeOrigin: true
  },
  payment: {
    target: process.env.PAYMENT_SERVICE_URL || 'http://localhost:4007',
    path: '/api/v1/payments',
    changeOrigin: true
  },
  review: {
    target: process.env.REVIEW_SERVICE_URL || 'http://localhost:4008',
    path: '/api/v1/reviews',
    changeOrigin: true
  },
  notification: {
    target: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4009',
    path: '/api/v1/notifications',
    changeOrigin: true
  },
  contact: {
    target: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4009',
    path: '/api/v1/contact',
    changeOrigin: true
  },
  cms: {
    target: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4009',
    path: '/api/v1/cms',
    changeOrigin: true
  },
  uploads: {
    target: process.env.BOOK_SERVICE_URL || 'http://localhost:4003',
    path: '/uploads',
    changeOrigin: true
  }
};
