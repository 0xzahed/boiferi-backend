import dotenv from 'dotenv';
dotenv.config();
export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '4006', 10),
  DATABASE_URL: process.env.DATABASE_URL || '',
  AUTH_SERVICE_URL: process.env.AUTH_SERVICE_URL || 'http://localhost:4001',
  NOTIFICATION_SERVICE_URL: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4009',
  BOOK_SERVICE_URL: process.env.BOOK_SERVICE_URL || 'http://localhost:4003',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};
