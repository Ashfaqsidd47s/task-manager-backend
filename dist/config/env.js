// src/env.ts
import { z } from 'zod';
const envSchema = z.object({
    DATABASE_URL: z.url(), // enforces it's a valid URL
    PORT: z.coerce.number().default(3000),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    JWT_SECRET: z.string(),
    SERVER_URL: z.url(),
    FRONTEND_URL: z.url(),
    // add all your vars
});
const env = envSchema.parse(process.env);
export default env;
//# sourceMappingURL=env.js.map