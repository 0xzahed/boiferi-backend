import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { requestLogger, errorHandler, rateLimiter, ApiResponse } from '@boiferi/shared';
import notificationRoutes from './routes/notification.routes';
import contactRoutes from './routes/contact.routes';
import cmsRoutes from './routes/cms.routes';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(rateLimiter);
app.use(requestLogger);

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Boiferi Notification Service API', version: '1.0.0', description: 'Email and notification endpoints' },
    servers: [{ url: 'http://localhost:4009/api/v1' }]
  },
  apis: ['./src/routes/*.ts']
};
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerJsdoc(swaggerOptions)));

app.get('/health', (_req, res) => {
  res.status(200).json(ApiResponse.success({ status: 'healthy', service: 'notification-service' }, 'Service is healthy'));
});

app.use('/api/v1/notifications', notificationRoutes);
app.use('/api/v1/contact', contactRoutes);
app.use('/api/v1/cms', cmsRoutes);
app.use((_req, res) => { res.status(404).json(ApiResponse.error('Route not found', 404)); });
app.use(errorHandler);

export default app;
