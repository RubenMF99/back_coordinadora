import { Router } from 'express';
import authRoutes from './auth.routes';

const router = Router();

router.use('/auth', authRoutes);

// Futuro:
// router.use('/quotations', quotationRoutes);
// router.use('/shipping', shippingRoutes);

export default router;
