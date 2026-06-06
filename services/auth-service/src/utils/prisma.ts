import { PrismaClient } from '../../generated/prisma';
import { logger } from '@boiferi/shared';

const prisma = new PrismaClient({
  log: [
    { emit: 'event', level: 'query' },
    { emit: 'event', level: 'error' },
    { emit: 'event', level: 'info' },
    { emit: 'event', level: 'warn' }
  ]
});

prisma.$on('query', (e: any) => {
  logger.debug('Prisma Query', { query: e.query, duration: e.duration });
});

prisma.$on('error', (e: any) => {
  logger.error('Prisma Error', { message: e.message });
});

export { prisma };
