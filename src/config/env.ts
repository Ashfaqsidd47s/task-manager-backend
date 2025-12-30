// src/env.ts
import { config } from 'dotenv';
import { expand } from 'dotenv-expand';

import { z, ZodError } from 'zod';

const EnvSchema = z.object({
DB_HOST: z.string(),
 DB_USER: z.string(),
    DB_PASSWORD: z.string(),
    DB_NAME: z.string(),
    DB_PORT: z.coerce.number(),
    DATABASE_URL: z.string(),
    PORT: z.coerce.number().default(8000),
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    JWT_SECRET: z.string(),
    SERVER_URL: z.url(),
    FRONTEND_URL: z.url(),
});

expand(config());

export type EnvSchema = z.infer<typeof EnvSchema>;

try {
    EnvSchema.parse(process.env);
} catch (error) {
    if (error instanceof ZodError) {
        let message = 'Missing required values in .env:\n';
        error.issues.forEach((issue) => {
            const key = issue.path[0];
            const keyString = typeof key === 'symbol' ? key.toString() : String(key);
            message += `${keyString}\n`;
        });
        const e = new Error(message);
        e.stack = '';
        throw e;
    } else {
        console.error(error);
    }
}

export default EnvSchema.parse(process.env);
