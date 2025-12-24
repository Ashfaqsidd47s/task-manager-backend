// src/middlewares/auth.ts
import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { UnauthorizedError } from '../utils/error.js';

const JWT_SECRET = config.jwtSecret;

interface AuthenticatedRequest extends Request {
    user?: { userId: number; email: string }; // Or whatever payload you sign
}

export const authenticate = (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    const token = req.cookies['auth_token'];

    if (!token) {
        throw new UnauthorizedError('Authentication required');
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as { userId: number; email: string };

        // Attach the user to the request for controllers
        req.user = decoded;

        next();
    } catch (err) {
        throw new UnauthorizedError('Invalid or expired token');
    }
};
