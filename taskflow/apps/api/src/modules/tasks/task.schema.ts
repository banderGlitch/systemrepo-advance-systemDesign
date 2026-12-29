
import { z } from "zod";

export const createTaskSchema = z.object({
    title: z
        .string()
        .min(3, "Title must contain at least 3 characters")
        .max(100, "Title cannot exceed 100 characters"),

    description: z
        .string()
        .min(5, "Description must contain at least 5 characters"),

    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),

    status: z.enum(["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"]).optional().default("TODO"),

}).refine(
    (data) => Object.keys(data).length > 0,
    "At least one field must be provided"
)



export const updateTaskSchema = z
    .object({
        title: z.string()
            .min(3, "Title must contain at least 3 characters")
            .max(100, "Title cannot exceed 100 characters")
            .optional(),

        description: z.string()
            .min(5, "Description must contain at least 5 characters")
            .optional(),

        priority: z.enum(["LOW", "MEDIUM", "HIGH"])
            .optional(),

        status: z.enum([
            "TODO",
            "IN_PROGRESS",
            "IN_REVIEW",
            "DONE",
        ]).optional(),
    })
    .refine(
        (data) => Object.keys(data).length > 0,
        "At least one field must be provided"
    );


export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;



export type CreateTaskInput = z.infer<typeof createTaskSchema>;
