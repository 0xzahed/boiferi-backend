import { AuthService } from '../services/auth.service';
import { AuthRepository } from '../repositories/auth.repository';
import { ConflictException, UnauthorizedException } from '@boiferi/shared';
import { prisma } from '../utils/prisma';

jest.mock('../repositories/auth.repository');

describe('AuthService', () => {
  let service: AuthService;
  let repository: jest.Mocked<AuthRepository>;

  beforeEach(() => {
    repository = new AuthRepository() as jest.Mocked<AuthRepository>;
    service = new AuthService();
    (service as any).repository = repository;
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      repository.findUserByEmail = jest.fn().mockResolvedValue(null);
      repository.createUser = jest.fn().mockResolvedValue({
        id: 'user-1',
        email: 'test@example.com',
        role: 'CUSTOMER',
        password: 'hashed',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastLoginAt: null
      });
      repository.createAuditLog = jest.fn().mockResolvedValue({});
      repository.createRefreshToken = jest.fn().mockResolvedValue({});

      const result = await service.register({
        email: 'test@example.com',
        password: 'Password123!',
        firstName: 'Test',
        lastName: 'User'
      });

      expect(result.accessToken).toBeDefined();
      expect(result.refreshToken).toBeDefined();
      expect(result.user.email).toBe('test@example.com');
    });

    it('should throw ConflictException if email already exists', async () => {
      repository.findUserByEmail = jest.fn().mockResolvedValue({
        id: 'user-1',
        email: 'test@example.com',
        role: 'CUSTOMER',
        password: 'hashed',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastLoginAt: null
      });

      await expect(
        service.register({ email: 'test@example.com', password: 'Password123!' })
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('login', () => {
    it('should login with valid credentials', async () => {
      repository.findUserByEmail = jest.fn().mockResolvedValue({
        id: 'user-1',
        email: 'test@example.com',
        role: 'CUSTOMER',
        password: '$2b$10$testhash',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastLoginAt: null
      });
      repository.updateUser = jest.fn().mockResolvedValue({});
      repository.createAuditLog = jest.fn().mockResolvedValue({});
      repository.createRefreshToken = jest.fn().mockResolvedValue({});

      // Mock password.compare to return true
      jest.spyOn(require('@boiferi/shared').password, 'compare').mockResolvedValue(true);

      const result = await service.login({
        email: 'test@example.com',
        password: 'Password123!'
      });

      expect(result.accessToken).toBeDefined();
      expect(result.user.email).toBe('test@example.com');
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      repository.findUserByEmail = jest.fn().mockResolvedValue(null);

      await expect(
        service.login({ email: 'test@example.com', password: 'wrong' })
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
