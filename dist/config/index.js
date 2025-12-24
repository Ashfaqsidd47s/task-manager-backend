// src/config/index.ts
import env from './env.js'; // ← add .js if using ESM
export const config = {
    databaseUrl: env.DATABASE_URL, // ← fully typed, no error
    port: env.PORT,
    nodeEnv: env.NODE_ENV,
    jwtSecret: env.JWT_SECRET,
    serverUrl: env.SERVER_URL,
    frontendUrl: env.FRONTEND_URL,
    // ...
};
//# sourceMappingURL=index.js.map