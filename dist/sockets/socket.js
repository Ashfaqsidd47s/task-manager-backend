import { Server as HttpServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { config } from '../config/index.js';
import { authenticate } from '../middlewares/auth-middleware.js';
let io;
const adaptExpressMiddleware = (middleware) => {
    return (socket, next) => {
        const req = socket.request;
        // Fake res object (we don't use it, but middleware might expect it)
        const res = {
            // Minimal fake response to avoid crashes if middleware uses res
            status: () => res,
            json: () => res,
            end: () => res,
        };
        // Run your middleware, but catch errors and pass to next()
        try {
            middleware(req, res, (err) => {
                if (err) {
                    return next(err);
                }
                next();
            });
        }
        catch (err) {
            next(err);
        }
    };
};
export const initSocket = (httpServer) => {
    io = new SocketIOServer(httpServer, {
        cors: {
            origin: [config.frontendUrl, config.serverUrl],
            credentials: true,
        },
    });
    // Authenticate socket connection with jwt
    io.use(adaptExpressMiddleware(authenticate));
    // Socket connection
    io.on('connection', (socket) => {
        const user = socket.user;
        console.log(`User ${user?.id || 'unknown'} connected via WebSocket`);
        socket.join('task-global');
        socket.on('disconnect', () => {
            console.log(`User ${user?.id || 'unknown'} disconnected`);
        });
    });
};
// Helper to broadcast task changes
export const broadcastTaskUpdate = (task) => {
    if (io) {
        io.to('tasks-global').emit('taskUpdated', task);
    }
};
export const broadcastTaskCreated = (task) => {
    if (io) {
        io.to('tasks-global').emit('taskCreated', task);
    }
};
export const broadcastTaskDeleted = (taskId) => {
    if (io) {
        io.to('tasks-global').emit('taskDeleted', taskId);
    }
};
export { io };
//# sourceMappingURL=socket.js.map