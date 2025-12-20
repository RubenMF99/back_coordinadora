import { pool } from '../connection';
import { User } from '../../../../domain/entities/User';
import { UserRepository } from '../../../../domain/repositories/UserRepository';

export class PostgresUserRepository implements UserRepository {

  async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query(
      'SELECT * FROM coordinadora.users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) return null;

    const row = result.rows[0];
    return new User(
      row.id,
      row.first_name,
      row.last_name,
      row.email,
      row.phone,
      row.password,
      row.created_at
    );
  }

  async create(user: User): Promise<User> {
    const result = await pool.query(
      `INSERT INTO coordinadora.users
       (first_name, last_name, email, phone, password)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        user.firstName,
        user.lastName,
        user.email,
        user.phone,
        user.password,
      ]
    );

    const row = result.rows[0];
    return new User(
      row.id,
      row.first_name,
      row.last_name,
      row.email,
      row.phone,
      row.password,
      row.created_at
    );
  }
}
