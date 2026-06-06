import { PrismaClient } from '../../generated/prisma';
import { logger } from '@boiferi/shared';

const prisma = new PrismaClient();

prisma.$on('query' as never, (e: any) => {
  logger.debug('Prisma Query', { query: e.query, duration: e.duration });
});

export { prisma };
