import type { ErrorRequestHandler } from 'express';
import { ZodError } from "zod";

import { AppError } from "../errors/app-error.js";
import { logger } from "../../config/logger.js";


export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    // Handle Zod validation errors
    if (error instanceof ZodError) {
        return res.status(400).json({
            success: false,
            error: {
                code: "VALIDATION_ERROR",
                message: "Request validation failed",
                details: error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            },
        });
    }

    // Handle known application errors
    if (error instanceof AppError) {
        logger.warn(
            {
                errorCode: error.code,
                statusCode: error.statusCode,
                path: req.originalUrl,
                method: req.method,
            },
            error.message
        );

        return res.status(error.statusCode).json({
            success: false,
            error: {
                code: error.code,
                message: error.message,
                ...(error.details !== undefined && {
                    details: error.details,
                }),
            },
        });
    }
    // Handle unexpected errors
    logger.error(
        {
            err: error,
            path: req.originalUrl,
            method: req.method,
        },
        "Unexpected application error"
    );

    return res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Something went wrong. Please try again later.",
        },
    });


}