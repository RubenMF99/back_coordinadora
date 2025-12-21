import request from 'supertest';
import app from '../../../infrastructure/http/app'; 
import { pool } from '../../../infrastructure/database/postgres/connection';

let token: string;
let quotationId: number;

describe('HU3 - Integración: Crear orden de envío', () => {

  beforeAll(async () => {
    await pool.query('DELETE FROM coordinadora.shipping_orders');
    await pool.query('DELETE FROM coordinadora.quotations');
    await pool.query('DELETE FROM coordinadora.users');

    await request(app)
      .post('/api/auth/register')
      .send({
        firstName: 'Juan',
        lastName: 'Test',
        email: 'juan@test.com',
        phone: '123456',
        password: 'Password123!'
      });

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'juan@test.com',
        password: 'Password123!'
      });

    token = loginRes.body.token;

    const addressRes = await pool.query(`
      INSERT INTO coordinadora.addresses
      (address_line, city, state, country, postal_code)
      VALUES
      ('Calle 1', 'Bogotá', 'Cundinamarca', 'CO', '110111'),
      ('Calle 2', 'Medellín', 'Antioquia', 'CO', '050001')
      RETURNING id
    `);

    const originAddressId = addressRes.rows[0].id;
    const destinationAddressId = addressRes.rows[1].id;

    await pool.query(`
      INSERT INTO coordinadora.rates
      (origin, destination, min_weight, max_weight, price)
      VALUES ('BOG', 'MED', 0, 30, 20000)
    `);

    const quotationRes = await request(app)
      .post('/api/quotations/quote')
      .set('Authorization', `Bearer ${token}`)
      .send({
        origin: 'BOG',
        destination: 'MED',
        realWeight: 3,
        height: 50,
        width: 40,
        length: 30,
        originAddressId,
        destinationAddressId
      });

    quotationId = quotationRes.body.id;
  });

  it('debe crear una orden de envío a partir de una cotización válida', async () => {
    const res = await request(app)
      .post('/api/shipping')
      .set('Authorization', `Bearer ${token}`)
      .send({
        quotationId
      });

    expect(res.status).toBe(201);
    expect(res.body.tracking_number).toContain('TRK-');
    expect(res.body.status).toBe('pending');
  });

  it('debe fallar si se intenta reutilizar la misma cotización', async () => {
    const res = await request(app)
      .post('/api/shipping')
      .set('Authorization', `Bearer ${token}`)
      .send({
        quotationId
      });

    expect(res.status).toBe(409);
    expect(res.body.error).toBe('QUOTATION_ALREADY_USED');
  });

});
afterAll(async () => {
  await pool.end(); 
});