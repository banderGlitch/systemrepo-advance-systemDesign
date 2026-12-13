
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pinoHttp = require("pino-http");

import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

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

export default app;
