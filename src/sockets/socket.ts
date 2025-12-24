import { Server as HttpServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { config } from '../config/index.js';
import type { Request } from 'express';
import { authenticate } from '../middlewares/auth-middleware.js';

let io: SocketIOServer;

const adaptExpressMiddleware = (
    middleware: (req: Request, res: any, next: (err?: any) => void) => void
) => {
    return (socket: Socket, next: (err?: any) => void) => {
        const req = socket.request as Request;

        // Fake res object (we don't use it, but middleware might expect it)
        const res = {
            // Minimal fake response to avoid crashes if middleware uses res
            status: () => res,
            json: () => res,
            end: () => res,
        } as any;

        // Run your middleware, but catch errors and pass to next()
        try {
            middleware(req, res, (err: any) => {
                if (err) {
                    return next(err);
                }
                next();
            });
        } catch (err) {
            next(err);
        }
    };
};

export const initSocket = (httpServer: HttpServer) => {
    io = new SocketIOServer(httpServer, {
        cors: {
            origin: [config.frontendUrl, config.serverUrl],
            credentials: true,
        },
    });

    // Authenticate socket connection with jwt
    io.use(adaptExpressMiddleware(authenticate));

    // Socket connection
    io.on('connection', (socket: Socket) => {
        const user = (socket as any).user;
        console.log(`User ${user?.id || 'unknown'} connected via WebSocket`);

        socket.join('task-global');

        socket.on('disconnect', () => {
            console.log(`User ${user?.id || 'unknown'} disconnected`);
        });
    });
};

// Helper to broadcast task changes
export const broadcastTaskUpdate = (task: any) => {
    if (io) {
        io.to('tasks-global').emit('taskUpdated', task);
    }
};

export const broadcastTaskCreated = (task: any) => {
    if (io) {
        io.to('tasks-global').emit('taskCreated', task);
    }
};

export const broadcastTaskDeleted = (taskId: number) => {
    if (io) {
        io.to('tasks-global').emit('taskDeleted', taskId);
    }
};

export { io };
