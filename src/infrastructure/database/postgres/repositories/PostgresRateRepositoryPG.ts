import { pool } from '../connection'
import {
  Rate,
  RateRepository,
} from '../../../../domain/repositories/RateRepository'

export class PostgresRateRepository implements RateRepository {
  async findRate(
    origin: string,
    destination: string,
    weight: number
  ): Promise<Pick<Rate, 'id' | 'price'> | null> {
    const result = await pool.query(
      `SELECT id, price
       FROM coordinadora.rates
       WHERE origin = $1
         AND destination = $2
         AND $3 BETWEEN min_weight AND max_weight
       LIMIT 1`,
      [origin, destination, weight]
    )

    return result.rows[0] || null
  }

  async findAll(): Promise<Rate[]> {
    const result = await pool.query(
      `SELECT
         id,
         origin,
         destination,
         min_weight AS "minWeight",
         max_weight AS "maxWeight",
         price
       FROM coordinadora.rates
       ORDER BY origin, destination, min_weight`
    )

    return result.rows
  }
}
