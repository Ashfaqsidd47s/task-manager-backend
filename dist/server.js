// src/server.ts
import { createServer } from 'http';
import dotenv from 'dotenv';
import app from './app.js';
import { config } from './config/index.js';
import { initSocket } from './sockets/socket.js';
dotenv.config();
const PORT = config.port || 8000;
// HTTP SERVER
const server = createServer(app);
//WEBSOCKET CONNECTION
initSocket(server);
// Start listening
server.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
});
// Graceful shutdown
process.on('SIGINT', () => {
    console.log(' Shutting down...');
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});
// Export server for testing / Socket.io
export { server };
//# sourceMappingURL=server.js.map