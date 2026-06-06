import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import {
  requestLogger,
  errorHandler,
  rateLimiter,
  ApiResponse
} from '@boiferi/shared';
import authRoutes from './routes/auth.routes';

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
    info: {
      title: 'Boiferi Auth Service API',
      version: '1.0.0',
      description: 'Authentication and authorization endpoints for Boiferi'
    },
    servers: [
      { url: 'http://localhost:4001/api/v1' }
    ]
  },
  apis: ['./src/routes/*.ts']
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs));

app.get('/health', (_req, res) => {
  res.status(200).json(ApiResponse.success({ status: 'healthy', service: 'auth-service' }, 'Service is healthy'));
});

app.use('/api/v1/auth', authRoutes);

app.use((_req, res) => {
  res.status(404).json(ApiResponse.error('Route not found', 404));
});

app.use(errorHandler);

export default app;
