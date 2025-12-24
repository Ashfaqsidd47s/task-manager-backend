import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { UnauthorizedError } from '../utils/error.js';
const JWT_SECRET = config.jwtSecret;
export const authenticate = (req, _res, next) => {
    const token = req.cookies['auth_token'];
    if (!token) {
        throw new UnauthorizedError('Authentication required');
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        // Attach the user to the request for controllers
        req.user = decoded;
        next();
    }
    catch (err) {
        throw new UnauthorizedError('Invalid or expired token');
    }
};
//# sourceMappingURL=auth-middleware.js.map