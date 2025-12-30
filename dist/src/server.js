// src/server.ts
import './config/env';
import { createServer } from 'http';
import app from './app';
import { config } from './config/index';
import { initSocket } from './sockets/socket';
import { prisma } from './lib/prisma';
const PORT = config.port || 8000;
// HTTP SERVER
const server = createServer(app);
async function startServer() {
    try {
        // ✅ Check Prisma DB connection
        await prisma.$queryRaw `SELECT 1`;
        console.log('✅ Database connection verified');
        // WebSocket connection
        initSocket(server);
        // Start HTTP server
        server.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    }
    catch (error) {
        console.error('❌ Failed to connect to the database');
        console.error(error);
        process.exit(1); // Stop the app
    }
}
startServer();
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