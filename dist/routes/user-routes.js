// src/routes/user.ts
// Create this file
import express from 'express';
import { authenticate } from '../middlewares/auth-middleware.js';
import { getAllUsers, getMe, updateMe, updatePassword } from '../controllers/user-controller.js';
import { updatePasswordSchema } from '../schemas/user-schema.js';
import { validateBody } from '../middlewares/validate-body.js';
const router = express.Router();
// Protected: get current user details
router.use(authenticate);
router.get('/me', getMe);
router.get('/', getAllUsers);
router.patch('/me', updateMe);
router.patch('/password', validateBody(updatePasswordSchema), updatePassword);
export default router;
//# sourceMappingURL=user-routes.js.map