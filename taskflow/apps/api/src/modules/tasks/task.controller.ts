
import type { RequestHandler } from "express";
import type { CreateTaskInput } from "./task.schema.js";

export const createTask: RequestHandler = (req, res) => {
    const taskData = req.body as CreateTaskInput;

    // Temporary response until we connect the database
    return res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: {
            id: "temp-task-001",
            ...taskData,
            status: "TODO",
            createdAt: new Date().toISOString(),
        },
    });
};
