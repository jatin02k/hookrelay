
import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, () => {
    console.log(`HookRelay running on port ${env.PORT}`);
});

let isShuttingDown = false;

export const gracefulShutdown = (signal: string): void => {
    if (isShuttingDown) return;

    isShuttingDown = true;

    console.log(`\nReceived ${signal}. Starting graceful shutdown...`);

    const shutdownTimer = setTimeout(() => {
        console.error("Shutdown timed out. Forcefully closing connections.");

        server.closeAllConnections();
        process.exit(1);
    }, 10_000);

    server.close((error) => {
        clearTimeout(shutdownTimer);

        if (error) {
            console.error("Error closing HTTP server:", error);
            process.exitCode = 1;
            return;
        }

        console.log("HTTP server closed.");
        process.exitCode = 0;
    });
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));
