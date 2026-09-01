import express, { Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { openapiPaths, openapiTags } from './docs/openapi.spec';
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

// Behind two reverse proxies (host nginx → backend nginx → api-gateway), so
// trust the X-Forwarded-For chain to determine the real client IP for
// rate limiting. 'all' is safe here because the gateway is not directly
// exposed to the internet.
app.set('trust proxy', true);

app.use((req, res, next) => {
  if (req.path.startsWith('/docs')) {
    return helmet({ contentSecurityPolicy: false })(req, res, next);
  }
  return helmet()(req, res, next);
});
app.use(cors());

// Skip body parsing for proxied API routes — http-proxy-middleware needs the raw stream
app.use((req, res, next) => {
  if (req.path.startsWith('/api/v1/')) {
    return next();
  }
  express.json()(req, res, next);
});
app.use((req, res, next) => {
  if (req.path.startsWith('/api/v1/')) {
    return next();
  }
  express.urlencoded({ extended: true })(req, res, next);
});
app.use(rateLimiter);
app.use(requestLogger);

const specs = {
  openapi: '3.0.0',
  info: {
    title: 'Boiferi API Gateway',
    version: '1.0.0',
    description: 'Central API Gateway for Boiferi Microservices'
  },
  servers: [
    { url: `${process.env.PUBLIC_URL || 'http://localhost:8080'}/api/v1` }
  ],
  tags: openapiTags,
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  },
  paths: openapiPaths
};
app.use('/docs', swaggerUi.serve, swaggerUi.setup(specs, { customCss: '' }));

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
    pathFilter: config.path,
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

  app.use(createProxyMiddleware(proxyOptions));
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json(ApiResponse.error('API endpoint not found', 404));
});

app.use(errorHandler);

export default app;
