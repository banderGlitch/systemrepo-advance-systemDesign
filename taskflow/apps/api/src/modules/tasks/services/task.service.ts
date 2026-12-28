import type { CreateTaskInput } from "../task.schema.js";
import { taskRepository } from "../repositories/in-memory-task.repository.js";

export const createTaskService = async (taskData: CreateTaskInput) => {
    const task = await taskRepository.create(taskData);

    return task;
};


export const getAllTasksService = async () => {
    const tasks = await taskRepository.findAll();    

    return tasks;
}