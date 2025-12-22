import { Router } from 'express'
import { QuotationController } from '../controllers/QuotationController'
import { authMiddleware } from '../middlewares/auth.middleware'
import { validateQuotation } from '../middlewares/validateQuotation.middleware'

const quotationRoutes = Router()

/**
 * @swagger
 * tags:
 *   name: Quotations
 *   description: Cotización de envíos
 */

/**
 * @swagger
 * /quotations/quote:
 *   post:
 *     summary: Cotizar un envío
 *     tags: [Quotations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - realWeight
 *               - height
 *               - width
 *               - length
 *               - origin
 *               - destination
 *               - originAddressId
 *               - destinationAddressId
 *             properties:
 *               realWeight:
 *                 type: number
 *               height:
 *                 type: number
 *               width:
 *                 type: number
 *               length:
 *                 type: number
 *               origin:
 *                 type: string
 *               destination:
 *                 type: string
 */

/**
 * @swagger
 * /quotations/rates:
 *   get:
 *     summary: Obtener tarifas disponibles
 *     tags: [Quotations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de tarifas
 */

quotationRoutes.get('/rates', authMiddleware, QuotationController.getRates)

quotationRoutes.post(
  '/quote',
  authMiddleware,
  validateQuotation,
  QuotationController.quote
)

export default quotationRoutes
