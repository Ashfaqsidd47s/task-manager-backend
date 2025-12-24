// src/index.ts
// Barrel file: central export point for all your modules
// Core app & server
export { default as app } from "./app";
export { server } from "./server"; // ← Add this line (export your server instance)
// Auth-related exports
export * from "./controllers/auth-controller";
export * from "./routes/auth-routes";
export * from "./services/auth-service";
// Middlewares
// export * from "./middlewares/auth-middleware
export * from "./middlewares/validate"; // Zod validation middleware (add later)
// Prisma & utils
export * from "./lib/prisma";
// Config (if needed)
// export * from "./config/env";
