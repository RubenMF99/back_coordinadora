import { Router } from 'express';
import { ShippingOrderController } from '../controllers/ShippingOrderController';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validateShippingOrder } from '../middlewares/validateShippingOrder.middleware';

const shippingRoutes = Router();

/**
 * @swagger
 * /shipping:
 *   post:
 *     summary: Crear orden de envío desde una cotización
 *     tags: [Shipping Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - quotationId
 *             properties:
 *               quotationId:
 *                 type: number
 */
shippingRoutes.post(
  '/',
  authMiddleware,
  validateShippingOrder,
  ShippingOrderController.create
);

export default shippingRoutes;
