// src/index.ts
// Barrel file: central export point for all your modules
// Core app & server
export { default as app } from './app.js';
export { server } from './server.js';
// Auth-related exports
export * from './controllers/auth-controller.js';
export * from './routes/auth-routes.js';
export * from './services/auth-service.js';
// Middlewares
export * from './middlewares/auth-middleware.js';
export * from './middlewares/validate-body.js';
export * from './middlewares/validate-body.js';
// Prisma & utils
export * from './lib/prisma.js';
// Config (if needed)
// export * from "./config/env";
//# sourceMappingURL=index.js.map