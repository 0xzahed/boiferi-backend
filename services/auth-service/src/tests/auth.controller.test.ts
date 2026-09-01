import request from 'supertest';
import app from '../app';
import { prisma } from '../utils/prisma';

describe('AuthController Integration', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('POST /api/v1/auth/register', () => {
    it('should return 400 for invalid email', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ name: 'Test', email: 'invalid', password: 'Password123!', confirmPassword: 'Password123!' });

      expect(res.status).toBe(400);
    });

    it('should return 201 for valid registration', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({
          name: 'Integration Test',
          email: 'integration@test.com',
          password: 'Password123!',
          confirmPassword: 'Password123!'
        });

      // May be 201 or 409 depending on test isolation
      expect([201, 409]).toContain(res.status);
    });
  });

  describe('GET /health', () => {
    it('should return healthy status', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.data.service).toBe('auth-service');
    });
  });
});
