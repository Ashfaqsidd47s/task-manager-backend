// src/middlewares/validate.ts
import type { Request, Response, NextFunction } from 'express';
import { ZodObject, z } from 'zod';
import { ValidationError } from '../utils/error.js';

export const validateBody = <T extends ZodObject>(schema: T) => {
    return async (req: Request, _res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            const fieldErrors: Record<string, string[]> = {};

            for (const issue of result.error.issues) {
                const field = issue.path.join('.');
                if (!fieldErrors[field]) {
                    fieldErrors[field] = [];
                }
                fieldErrors[field].push(issue.message);
            }

            throw new ValidationError(fieldErrors);
        }

        // Attach the validated, typed body to req
        (req as any).validatedBody = result.data as z.infer<T>;

        next();
    };
};

// Type helper for req.validatedBody
declare module 'express' {
    interface Request {
        validatedBody?: any; // Will be overridden by specific types
    }
}
