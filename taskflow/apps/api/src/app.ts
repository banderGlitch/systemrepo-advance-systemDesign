
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { createRequire } from "node:module";

import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

import { errorHandler } from "./shared/middleware/error-handler.js";
import { notFoundHandler } from "./shared/middleware/not-found.js";

import taskRoutes from "./modules/tasks/task.routes.js";

const require = createRequire(import.meta.url);
const pinoHttp = require("pino-http");

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: env.CORS_ORIGIN,
        credentials: true,
    })
);

// Request parsing
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// HTTP request logging
app.use(pinoHttp({ logger }));

// Health check
app.get("/api/v1/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "TaskFlow API is running",
        timestamp: new Date().toISOString(),
    });
});

// Task routes
app.use("/api/v1/tasks", taskRoutes);

// Not found handler
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);

export default app;
