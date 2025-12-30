// src/index.ts
// Barrel file: central export point for all your modules
// Core app & server
export { default as app } from './app';
export { server } from './server';
// Auth-related exports
export * from './controllers/auth-controller';
export * from './routes/auth-routes';
export * from './services/auth-service';
// Middlewares
export * from './middlewares/auth-middleware';
export * from './middlewares/validate-body';
export * from './middlewares/validate-body';
// Prisma & utils
export * from './lib/prisma';
// Config (if needed)
export * from './config/index';
// export * from "./config/env";
//# sourceMappingURL=index.js.map