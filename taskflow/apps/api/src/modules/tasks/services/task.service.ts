import type { CreateTaskInput } from "../task.schema.js";
import { taskRepository } from "../repositories/in-memory-task.repository.js";
import {NotFoundError} from "../../../shared/errors/not-found-error.js";

export const createTaskService = async (taskData: CreateTaskInput) => {
    const task = await taskRepository.create(taskData);

    return task;
};


export const getAllTasksService = async () => {
    const tasks = await taskRepository.findAll();    

    return tasks;
}

export const getTaskByIdService = async (id: string) => {
    const task = await taskRepository.findById(id);
    if (!task) {
        throw new NotFoundError("Task not found");
    }
    return task;
}