import bcrypt from 'bcrypt';

const SALT_ROUNDS = 12;

class PasswordUtil {
  async hash(plainPassword: string): Promise<string> {
    return bcrypt.hash(plainPassword, SALT_ROUNDS);
  }

  async compare(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}

export const passwordUtil = new PasswordUtil();
export { passwordUtil as password };
