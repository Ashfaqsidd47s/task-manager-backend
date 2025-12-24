import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth-routes.js';
import userRoutes from './routes/user-routes.js';
import taskRoutes from './routes/task-routes.js';
import { errorHandler } from './middlewares/error-handler.js';
import cookieParser from 'cookie-parser';
import { config } from './config/index.js';
const app = express();
app.use(cors({
    origin: [config.frontendUrl, config.serverUrl],
    credentials: true,
}));
app.use(cookieParser());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/tasks', taskRoutes);
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map