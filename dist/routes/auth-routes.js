import { Router } from 'express';
import { login, logout, register } from '../controllers/auth-controller.js';
import { validateBody } from '../middlewares/validate-body.js';
import { loginSchema, registerSchema } from '../schemas/auth-schema.js';
const router = Router();
router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.post('/logout', logout);
export default router;
//# sourceMappingURL=auth-routes.js.map