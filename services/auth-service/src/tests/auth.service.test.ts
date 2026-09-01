import { AuthService } from '../services/auth.service';
import { AuthRepository } from '../repositories/auth.repository';
import { ConflictException, UnauthorizedException } from '@boiferi/shared';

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
      repository.findUserByPhone = jest.fn().mockResolvedValue(null);
      repository.createUser = jest.fn().mockResolvedValue({
        id: 'user-1',
        name: 'Test User',
        email: 'test@example.com',
        phone: '01700000001',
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
        name: 'Test User',
        phone: '01700000001',
        password: 'Password123!',
        confirmPassword: 'Password123!'
      });

      expect(result.accessToken).toBeDefined();
      expect(result.refreshToken).toBeDefined();
      expect(result.user.email).toBe('test@example.com');
    });

    it('should throw ConflictException if phone already exists', async () => {
      repository.findUserByPhone = jest.fn().mockResolvedValue({
        id: 'user-1',
        name: 'Test User',
        email: 'test@example.com',
        phone: '01700000001',
        role: 'CUSTOMER',
        password: 'hashed',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        lastLoginAt: null
      });

      await expect(
        service.register({ name: 'Test User', phone: '01700000001', password: 'Password123!', confirmPassword: 'Password123!' })
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('login', () => {
    it('should login with valid credentials', async () => {
      repository.findUserByPhone = jest.fn().mockResolvedValue({
        id: 'user-1',
        name: 'Test User',
        email: 'test@example.com',
        phone: '01700000001',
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
        phone: '01700000001',
        password: 'Password123!'
      });

      expect(result.accessToken).toBeDefined();
      expect(result.user.email).toBe('test@example.com');
    });

    it('should throw UnauthorizedException for invalid credentials', async () => {
      repository.findUserByPhone = jest.fn().mockResolvedValue(null);

      await expect(
        service.login({ phone: '01700000001', password: 'wrong' })
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
