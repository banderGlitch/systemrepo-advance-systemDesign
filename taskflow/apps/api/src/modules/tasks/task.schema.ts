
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



export const getTasksQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),

    status: z.enum([
        "TODO",
        "IN_PROGRESS",
        "IN_REVIEW",
        "DONE",
    ]).optional(),

    priority: z.enum([
        "LOW",
        "MEDIUM",
        "HIGH",
    ]).optional(),

    sortBy: z.enum([
        "createdAt",
        "title",
        "priority",
    ]).default("createdAt"),

    sortOrder: z.enum([
        "asc",
        "desc",
    ]).default("desc"),

    search: z.string().trim().min(1).optional(),
});

export type GetTasksQuery = z.infer<typeof getTasksQuerySchema>;

export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
