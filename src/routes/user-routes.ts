// src/routes/user.ts
// Create this file
import express from 'express';
import { authenticate } from '../middlewares/auth-middleware';
import { getAllUsers, getMe, updateMe, updatePassword } from '../controllers/user-controller';
import { updatePasswordSchema } from '../schemas/user-schema';
import { validateBody } from '../middlewares/validate-body';

const router = express.Router();

// Protected: get current user details
router.use(authenticate);
router.get('/me', getMe);
router.get('/', getAllUsers);
router.patch('/me', updateMe);
router.patch('/password', validateBody(updatePasswordSchema), updatePassword);

export default router;
