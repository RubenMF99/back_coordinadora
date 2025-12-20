import { pool } from '../connection';
import { RateRepository } from '../../../../domain/repositories/RateRepository';

export class PostgresRateRepository implements RateRepository {

  async findRate(origin: string, destination: string, weight: number) {
    const result = await pool.query(
      `SELECT id, price
       FROM coordinadora.rates
       WHERE origin = $1
         AND destination = $2
         AND $3 BETWEEN min_weight AND max_weight
       LIMIT 1`,
      [origin, destination, weight]
    );

    return result.rows[0] || null;
  }
}
