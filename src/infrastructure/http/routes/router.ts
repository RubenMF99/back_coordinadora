import { Router } from 'express';
import authRoutes from './auth.routes';
import quotationRoutes from './quotation.routes';
import shippingRoutes from './shipping.routes';
import shippingOrderRoutes from "./shippingOrder.routes";

const router = Router();

router.use('/auth', authRoutes);
router.use('/quotations', quotationRoutes);
router.use('/shipping', shippingRoutes);
router.use('/shipping-orders', shippingOrderRoutes);

export default router;
