import type { RequestHandler } from "express";
import { z } from "zod";

export const validateQuery = (
    schema: z.ZodType
): RequestHandler => {
    return (req, res, next) => {
        try {
            const validatedData = schema.parse(req.query);

            res.locals.validatedQuery = validatedData;

            next();
        } catch (error) {
            next(error);
        }
    };
};