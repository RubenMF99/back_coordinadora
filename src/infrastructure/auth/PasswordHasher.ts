import bcrypt from 'bcrypt';

export class PasswordHasher {
  static hash(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  static compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
