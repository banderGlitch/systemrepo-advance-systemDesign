
import type { RequestHandler } from "express";
import type { CreateTaskInput, GetTasksQuery, UpdateTaskInput } from "./task.schema.js";
import { BadRequestError } from "../../shared/errors/bad-request-error.js";

import {
    createTaskService, getAllTasksService, getTaskByIdService, updateTaskService , deleteTaskService
} from "./services/task.service.js";



export const createTask: RequestHandler = async (req, res, next) => {
    try {
        const taskData = req.body as CreateTaskInput;

        const task = await createTaskService(taskData);

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task,
        });
    } catch (error) {
        next(error);
    }
};


export const getAllTasks: RequestHandler = async (req, res, next) => {
    try {
        const query = res.locals.validatedQuery as GetTasksQuery;

        const result = await getAllTasksService(query);

        return res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            data: result.tasks,
            pagination: {
                total: result.total,
                page: result.page,
                limit: result.limit,
                totalPages: result.totalPages,
            },
        });
    } catch (error) {
        next(error);
    }
};

export const getTaskById: RequestHandler = async (req, res, next) => {
    try {
        const id = req.params.id;

        if (typeof id !== "string") {
            throw new BadRequestError("Invalid task ID");
        }

        const task = await getTaskByIdService(id);

        return res.status(200).json({
            success: true,
            message: "Task fetched successfully",
            data: task,
        });
    } catch (error) {
        next(error);
    }
};


export const updateTask: RequestHandler = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
            throw new BadRequestError("Invalid task ID");
        }

        const taskData = req.body as UpdateTaskInput;

        const updatedTask = await updateTaskService(id, taskData);

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask,
        });

    } catch (error) {
        next(error);
    }
};


export const deleteTask: RequestHandler = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (typeof id !== "string") {
            throw new BadRequestError("Invalid task ID");
        }

        await deleteTaskService(id);

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });

    } catch (error) {
        next(error);
    }
};