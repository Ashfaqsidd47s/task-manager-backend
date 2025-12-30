// src/config/index.ts
import env from './env'; // ← add .js if using ESM

export const config = {
    db_host: env.DB_HOST,
    db_name: env.DB_NAME,
    db_user: env.DB_USER,
    db_password: env.DB_PASSWORD,
    databaseUrl: env.DATABASE_URL, // ← fully typed, no error
    port: env.PORT,
    nodeEnv: env.NODE_ENV,
    jwtSecret: env.JWT_SECRET,
    serverUrl: env.SERVER_URL,
    frontendUrl: env.FRONTEND_URL,
    // ...
} as const;
