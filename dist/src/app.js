import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth-routes';
import userRoutes from './routes/user-routes';
import taskRoutes from './routes/task-routes';
import { errorHandler } from './middlewares/error-handler';
import cookieParser from 'cookie-parser';
import { config } from './config/index';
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