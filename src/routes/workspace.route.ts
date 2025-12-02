import { Router } from 'express';
import createWorkspace from '../controllers/workspace.controller';
import { requireAuth } from '../middlewares/auth.middleware';
const router = Router();

router.post('/workspace',requireAuth, createWorkspace);

export default router;