import { ZodObject, z } from "zod";
export const validateBody = (schema) => {
    return async (req, res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            const errors = {};
            for (const issue of result.error.issues) {
                const path = issue.path.join("."); // e.g. "user.email" or "items.0.price"
                if (!errors[path]) {
                    errors[path] = [];
                }
                errors[path].push(issue.message);
            }
            return res.status(400).json(errors);
        }
        // Attach the validated, typed body to req
        req.validatedBody = result.data;
        next();
    };
};
//# sourceMappingURL=validate.js.map