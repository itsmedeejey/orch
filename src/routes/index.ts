import { Router } from 'express';
import authRoutes from './auth.route';
import workspaceRoute from './workspace.route'

const router = Router();

// All auth routes now live under /auth
router.use('/auth', authRoutes);
router.use('/create',workspaceRoute)
export default router;