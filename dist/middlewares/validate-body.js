import { ZodObject, z } from 'zod';
import { ValidationError } from '../utils/error.js';
export const validateBody = (schema) => {
    return async (req, _res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            const fieldErrors = {};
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
        req.validatedBody = result.data;
        next();
    };
};
//# sourceMappingURL=validate-body.js.map