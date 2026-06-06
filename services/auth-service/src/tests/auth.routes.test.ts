import { validateRequest } from '@boiferi/shared';
import { loginSchema, registerSchema } from '../validators/auth.validator';

describe('Auth Validators', () => {
  describe('registerSchema', () => {
    it('should validate correct registration data', () => {
      const result = registerSchema.validate({
        email: 'test@example.com',
        password: 'Password123!'
      });
      expect(result.error).toBeUndefined();
    });

    it('should reject weak password', () => {
      const result = registerSchema.validate({
        email: 'test@example.com',
        password: 'weak'
      });
      expect(result.error).toBeDefined();
    });

    it('should reject invalid email', () => {
      const result = registerSchema.validate({
        email: 'not-an-email',
        password: 'Password123!'
      });
      expect(result.error).toBeDefined();
    });
  });

  describe('loginSchema', () => {
    it('should validate correct login data', () => {
      const result = loginSchema.validate({
        email: 'test@example.com',
        password: 'Password123!'
      });
      expect(result.error).toBeUndefined();
    });
  });
});
