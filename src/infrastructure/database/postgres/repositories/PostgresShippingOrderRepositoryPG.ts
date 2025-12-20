import { pool } from '../connection';

export class PostgresShippingOrderRepository {
  async findByQuotationId(quotationId: number) {
    const result = await pool.query(
      `SELECT * FROM coordinadora.shipping_orders WHERE quotation_id = $1`,
      [quotationId]
    );
    return result.rows[0] || null;
  }

  async create(data: {
    quotationId: number;
    trackingNumber: string;
    status: string;
  }) {
    const result = await pool.query(
      `INSERT INTO coordinadora.shipping_orders
       (quotation_id, tracking_number, status)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [data.quotationId, data.trackingNumber, data.status]
    );

    return result.rows[0];
  }
}
