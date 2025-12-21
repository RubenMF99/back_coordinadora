import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { ShippingOrderTrackingController } from "../controllers/ShippingOrderTrackingController";
import { UpdateShippingOrderStatusController } from "../controllers/UpdateShippingOrderStatusController";
import { GetShippingOrderTrackingUseCase } from "../../../aplicacion/use-cases/GetShippingOrderTrackingUseCase";
import { UpdateShippingOrderStatusUseCase } from "../../../aplicacion/use-cases/UpdateShippingOrderStatusUseCase";

import { PostgresShippingOrderRepository } from "../../database/postgres/repositories/PostgresShippingOrderRepositoryPG";

const shippingOrderRoutes = Router();

const shippingOrderRepository = new PostgresShippingOrderRepository();

const getShippingOrderTrackingUseCase =
  new GetShippingOrderTrackingUseCase(shippingOrderRepository);
const shippingOrderTrackingController =
  new ShippingOrderTrackingController(getShippingOrderTrackingUseCase);
const updateShippingOrderStatusUseCase =
  new UpdateShippingOrderStatusUseCase(shippingOrderRepository);
const updateShippingOrderStatusController =
  new UpdateShippingOrderStatusController(
    updateShippingOrderStatusUseCase
  );

/**
 * @swagger
 * /api/shipping-orders/{id}/tracking:
 *   get:
 *     summary: Obtener el estado y el historial de un envío
 *     description: |
 *       Permite a un usuario autenticado consultar el estado actual
 *       y el historial de estados de una orden de envío.
 *     tags:
 *       - Shipping Orders
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la orden de envío
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Información del tracking del envío
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Orden no encontrada
 */
shippingOrderRoutes.get(
  "/:id/tracking",
  authMiddleware,
  (req, res) => shippingOrderTrackingController.getTracking(req, res)
);

/**
 * @swagger
 * /api/shipping-orders/{id}/status:
 *   put:
 *     summary: Actualizar el estado de una orden de envío
 *     description: |
 *       Actualiza el estado de una orden de envío y notifica en tiempo real
 *       al usuario mediante WebSocket.
 *     tags:
 *       - Shipping Orders
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la orden de envío
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 example: in_transit
 *     responses:
 *       200:
 *         description: Estado actualizado correctamente
 *       400:
 *         description: Error en la solicitud
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Orden no encontrada
 */
shippingOrderRoutes.put(
  "/:id/status",
  authMiddleware,
  (req, res) =>
    updateShippingOrderStatusController.updateStatus(req, res)
);

export default shippingOrderRoutes;
