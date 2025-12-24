export const validateBody = (schema) => {
    return async (req, res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                error: {
                    message: result.error.issues.map((i) => i.message).join(", "),
                },
            });
        }
        // Attach the validated, typed body to req
        req.validatedBody = result.data;
        next();
    };
};
