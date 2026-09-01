import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { requestLogger, errorHandler, ApiResponse } from '@boiferi/shared';
import categoryRoutes from './routes/category.routes';

const app = express();
app.set('trust proxy', true);
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Boiferi Category Service API', version: '1.0.0', description: 'Category management endpoints' },
    servers: [{ url: 'http://localhost:4004/api/v1' }]
  },
  apis: ['./src/routes/*.ts']
};
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerJsdoc(swaggerOptions)));

app.get('/health', (_req, res) => {
  res.status(200).json(ApiResponse.success({ status: 'healthy', service: 'category-service' }, 'Service is healthy'));
});

app.use('/api/v1/categories', categoryRoutes);
app.use((_req, res) => { res.status(404).json(ApiResponse.error('Route not found', 404)); });
app.use(errorHandler);

export default app;
