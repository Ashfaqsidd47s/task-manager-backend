// src/middlewares/error-handler.ts
import type { Request, Response, NextFunction } from 'express';
import {
    ValidationError,
    UnauthorizedError,
    ForbiddenError,
    NotFoundError,
} from '../utils/error.js';

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
    // 1. Validation errors (Zod + business rules)
    if (err instanceof ValidationError) {
        return res.status(400).json(err.fieldErrors); // DRF-style: { "email": ["msg"] }
    }

    // 2. Authentication errors (no token or invalid token)
    if (err instanceof UnauthorizedError) {
        return res.status(401).json({
            error: { message: err.message },
        });
    }

    // 3. Permission denied (e.g., user tries to access someone else's task)
    if (err instanceof ForbiddenError) {
        return res.status(403).json({
            error: { message: err.message },
        });
    }

    // 4. Resource not found (e.g., task ID doesn't exist)
    if (err instanceof NotFoundError) {
        return res.status(404).json({
            error: { message: err.message },
        });
    }

    // 5. Unexpected errors (catch-all)
    console.error('Unhandled error:', err);
    return res.status(500).json({
        error: { message: 'Internal server error' },
    });
};
