
import type { RequestHandler } from "express";
import { z } from "zod";

export const validateBody = (
    schema: z.ZodType
): RequestHandler => {
    return (req, res, next) => {
        try {
            const validatedData = schema.parse(req.body);

            req.body = validatedData;

            next();
        } catch (error) {
            next(error);
        }
    };
};
