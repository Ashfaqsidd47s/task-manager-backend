import { createServer } from "http";
import dotenv from "dotenv";
import app from "./app";
dotenv.config();
const PORT = process.env.PORT || 5000;
// HTTP SERVER
const server = createServer(app);
// Start listening
server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
// Graceful shutdown
process.on("SIGINT", () => {
    console.log("🛑 Shutting down...");
    server.close(() => {
        console.log("💤 Server closed");
        process.exit(0);
    });
});
// Export server for testing / Socket.io
export { server };
