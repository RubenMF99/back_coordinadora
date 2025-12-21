import { pool } from "../connection";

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
    await pool.query("BEGIN");

    try {
      const result = await pool.query(
        `INSERT INTO coordinadora.shipping_orders
       (quotation_id, tracking_number, status)
       VALUES ($1, $2, $3)
       RETURNING *`,
        [data.quotationId, data.trackingNumber, data.status]
      );

      await pool.query(
        `INSERT INTO coordinadora.shipping_order_status_history
       (shipping_order_id, status)
       VALUES ($1, $2)`,
        [result.rows[0].id, result.rows[0].status]
      );

      await pool.query("COMMIT");
      return result.rows[0];
    } catch (error) {
      await pool.query("ROLLBACK");
      throw error;
    }
  }

  async findByIdWithHistory(orderId: number, userId: number) {
    const orderQuery = `
    SELECT so.id, so.tracking_number, so.status
    FROM coordinadora.shipping_orders so
    INNER JOIN coordinadora.quotations q ON q.id = so.quotation_id
    WHERE so.id = $1 AND q.user_id = $2
  `;

    const orderResult = await pool.query(orderQuery, [orderId, userId]);

    if (orderResult.rowCount === 0) return null;

    const historyResult = await pool.query(
      `SELECT status, created_at
     FROM coordinadora.shipping_order_status_history
     WHERE shipping_order_id = $1
     ORDER BY created_at ASC`,
      [orderId]
    );

    return {
      ...orderResult.rows[0],
      history: historyResult.rows,
    };
  }
  async updateStatus(orderId: number, newStatus: string) {
    await pool.query("BEGIN");

    try {
      // 1️⃣ Actualizar estado actual
      const orderResult = await pool.query(
        `
      UPDATE coordinadora.shipping_orders
      SET status = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING id, status, quotation_id
      `,
        [newStatus, orderId]
      );

      if (orderResult.rowCount === 0) {
        throw new Error("Orden no encontrada");
      }

      // 2️⃣ Guardar histórico
      await pool.query(
        `
      INSERT INTO coordinadora.shipping_order_status_history
      (shipping_order_id, status)
      VALUES ($1, $2)
      `,
        [orderId, newStatus]
      );

      // 3️⃣ Obtener userId (para socket)
      const userResult = await pool.query(
        `
      SELECT q.user_id
      FROM coordinadora.quotations q
      WHERE q.id = $1
      `,
        [orderResult.rows[0].quotation_id]
      );

      await pool.query("COMMIT");

      return {
        id: orderResult.rows[0].id,
        status: orderResult.rows[0].status,
        userId: userResult.rows[0].user_id,
      };
    } catch (error) {
      await pool.query("ROLLBACK");
      throw error;
    }
  }
}
