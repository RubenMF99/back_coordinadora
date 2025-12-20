import { Router } from 'express';
import authRoutes from './auth.routes';
import quotationRoutes from './quotation.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/quotations', quotationRoutes);
// router.use('/shipping', shippingRoutes);

export default router;
