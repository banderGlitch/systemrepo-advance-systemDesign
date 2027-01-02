import type { CreateTaskInput, UpdateTaskInput , GetTasksQuery } from "../task.schema.js";
import { taskRepository } from "../repositories/in-memory-task.repository.js";
import { NotFoundError } from "../../../shared/errors/not-found-error.js";

export const createTaskService = async (taskData: CreateTaskInput) => {
    const task = await taskRepository.create(taskData);

    return task;
};


export const getAllTasksService = async (query: GetTasksQuery) => {
    const tasks = await taskRepository.findAll(query);

    return tasks;
}

export const getTaskByIdService = async (id: string) => {
    const task = await taskRepository.findById(Number(id));
    if (!task) {
        throw new NotFoundError("Task not found");
    }
    return task;
}

export const updateTaskService = async (
    id: string,
    data: UpdateTaskInput
) => {
    const task = await taskRepository.update(Number(id), data);

    if (!task) {
        throw new NotFoundError("Task not found");
    }

    return task;
};


export const deleteTaskService = async (id: string) => {
    const isDeleted = await taskRepository.delete(Number(id));

    if (!isDeleted) {
        throw new NotFoundError("Task not found");
    }

    return true;
};