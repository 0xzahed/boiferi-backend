import express, { Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { createProxyMiddleware, Options } from 'http-proxy-middleware';
import type { ClientRequest, IncomingMessage, ServerResponse } from 'http';
import type { Socket } from 'net';
import {
  requestLogger,
  errorHandler,
  rateLimiter,
  ApiResponse,
  logger
} from '@boiferi/shared';
import { serviceConfig } from './configs/services';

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
      title: 'Boiferi API Gateway',
      version: '1.0.0',
      description: 'Central API Gateway for Boiferi Microservices'
    },
    servers: [
      { url: 'http://localhost:8080/api/v1' }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./src/**/*.ts', './src/docs/openapi.paths.ts']
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs));

/**
 * @swagger
 * /health:
 *   get:
 *     summary: API Gateway health check
 *     tags: [Gateway]
 *     responses:
 *       200:
 *         description: Gateway is healthy
 */
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json(ApiResponse.success({ status: 'healthy', service: 'api-gateway' }, 'API Gateway is healthy'));
});

/**
 * @swagger
 * /:
 *   get:
 *     summary: Gateway root / welcome
 *     tags: [Gateway]
 *     responses:
 *       200:
 *         description: Gateway information
 */
app.get('/', (_req: Request, res: Response) => {
  res.status(200).json(ApiResponse.success({
    name: 'Boiferi API Gateway',
    version: '1.0.0',
    services: Object.keys(serviceConfig)
  }, 'Welcome to Boiferi API Gateway'));
});

// Proxy middleware for each service
Object.entries(serviceConfig).forEach(([name, config]) => {
  const proxyOptions: Options = {
    target: config.target,
    changeOrigin: config.changeOrigin,
    on: {
      error: (err: Error, _req: IncomingMessage, res: ServerResponse<IncomingMessage> | Socket) => {
        logger.error(`Proxy error for ${name}: ${err.message}`);
        if ('headersSent' in res && !res.headersSent) {
          res.writeHead(503, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(
            ApiResponse.error(`Service ${name} is currently unavailable`, 503)
          ));
        }
      },
      proxyReq: (_proxyReq: ClientRequest, req: IncomingMessage) => {
        logger.debug(`Proxying ${req.method} ${req.url} to ${config.target}${req.url}`);
      }
    }
  };

  app.use(config.path, createProxyMiddleware(proxyOptions));
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json(ApiResponse.error('API endpoint not found', 404));
});

app.use(errorHandler);

export default app;
