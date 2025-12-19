// src/infrastructure/database/postgres/repositories/UserRepositoryPG.ts
import { Pool } from 'pg';
import { UserRepository } from '../../../../domain/repositories/UserRepository';
import { User } from '../../../../domain/entities/User';

export class UserRepositoryPG implements UserRepository {
  constructor(private readonly pool: Pool) {}

  async findById(id: number): Promise<User | null> {
    const result = await this.pool.query(
      'SELECT * FROM users WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) return null;

    return this.mapRowToUser(result.rows[0]);
  }

  async findByEmail(email: string): Promise<User | null> {
    const result = await this.pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) return null;

    return this.mapRowToUser(result.rows[0]);
  }

  async save(user: User): Promise<User> {
    const result = await this.pool.query(
      `
      INSERT INTO users (first_name, last_name, email, phone, password)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [
        user.firstName,
        user.lastName,
        user.email,
        user.phone,
        user.password
      ]
    );

    return this.mapRowToUser(result.rows[0]);
  }

  private mapRowToUser(row: any): User {
    return new User(
      row.id,
      row.first_name,
      row.last_name,
      row.email,
      row.phone,
      row.password
    );
  }
}
