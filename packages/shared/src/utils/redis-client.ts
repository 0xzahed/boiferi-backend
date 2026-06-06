import Redis from 'ioredis';
import { logger } from './logger';

let redisInstance: Redis | null = null;

function createRedisClient(): Redis {
  const client = new Redis({
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    password: process.env.REDIS_PASSWORD || undefined,
    retryStrategy: (times) => Math.min(times * 50, 2000),
    maxRetriesPerRequest: 3
  });

  client.on('connect', () => logger.info('Redis client connected'));
  client.on('error', (err) => logger.error('Redis client error', err));

  return client;
}

export const redisClient = {
  get instance(): Redis {
    if (!redisInstance) {
      redisInstance = createRedisClient();
    }
    return redisInstance;
  },

  async get(key: string): Promise<string | null> {
    return this.instance.get(key);
  },

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) {
      await this.instance.setex(key, ttlSeconds, value);
    } else {
      await this.instance.set(key, value);
    }
  },

  async del(key: string): Promise<void> {
    await this.instance.del(key);
  },

  async exists(key: string): Promise<boolean> {
    const result = await this.instance.exists(key);
    return result === 1;
  },

  async disconnect(): Promise<void> {
    if (redisInstance) {
      await redisInstance.quit();
      redisInstance = null;
    }
  }
};
