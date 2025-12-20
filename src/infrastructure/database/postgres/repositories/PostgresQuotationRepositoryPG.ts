import { pool } from '../connection';

export class PostgresQuotationRepository {
  async create(data: any) {
    const result = await pool.query(
      `INSERT INTO coordinadora.quotations
      (real_weight, volumetric_weight, charged_weight,
       height, width, length, price,
       user_id, rate_id, origin_address_id, destination_address_id)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      RETURNING *`,
      [
        data.realWeight,
        data.volumetricWeight,
        data.chargedWeight,
        data.height,
        data.width,
        data.length,
        data.price,
        data.userId,
        data.rateId,
        data.originAddressId,
        data.destinationAddressId,
      ]
    );

    return result.rows[0];
  }
  async findById(id: number) {
    const result = await pool.query(
      `SELECT * FROM coordinadora.quotations WHERE id = $1`,
      [id]
    );

    return result.rows[0] || null;
  }
}