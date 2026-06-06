import app from './app';
import { env } from './configs/env';
import { logger } from '@boiferi/shared';
import { prisma } from './utils/prisma';

async function bootstrap() {
  try {
    await prisma.$connect();
    logger.info('Category Service connected to database');
    app.listen(env.PORT, () => logger.info(`Category Service running on port ${env.PORT}`));
  } catch (error) {
    logger.error('Failed to start Category Service', error);
    process.exit(1);
  }
}
bootstrap();

process.on('SIGTERM', async () => { await prisma.$disconnect(); process.exit(0); });
process.on('SIGINT', async () => { await prisma.$disconnect(); process.exit(0); });
