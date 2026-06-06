import app from './app';
import { logger } from '@boiferi/shared';

const PORT = parseInt(process.env.PORT || '8080', 10);

app.listen(PORT, () => {
  logger.info(`API Gateway running on port ${PORT}`);
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down API Gateway gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down API Gateway gracefully');
  process.exit(0);
});
