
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
});



export type CreateTaskInput = z.infer<typeof createTaskSchema>;
