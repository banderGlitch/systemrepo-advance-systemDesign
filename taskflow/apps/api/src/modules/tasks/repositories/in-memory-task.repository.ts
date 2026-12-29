import type { CreateTaskInput, UpdateTaskInput } from "../task.schema.js";
import type { Task, TaskRepository } from "./task.repository.js";
// memory repository for tasks
// just to replicate this database
class InMemoryTaskRepository implements TaskRepository {
    private tasks: Task[] = [];

    async create(data: CreateTaskInput): Promise<Task> {
        const task: Task = {
            id: crypto.randomUUID(),
            title: data.title,
            description: data.description,
            priority: data.priority,
            status: "TODO",
            createdAt: new Date().toISOString(),
        };

        this.tasks.push(task);

        return task;
    }

    async findAll(): Promise<Task[]> {
        return this.tasks;
    }

    async findById(id: string): Promise<Task | null> {
        const task = this.tasks.find((task) => task.id === id);
        return task ?? null;
    }

    async update(
        id: string,
        data: UpdateTaskInput
    ): Promise<Task | null> {

        const taskIndex = this.tasks.findIndex(
            (task) => task.id === id
        );

        if (taskIndex === -1) {
            return null;
        }

        const existingTask = this.tasks[taskIndex];

        const updatedTask: Task = {
            ...existingTask,
            ...data,
        };




        this.tasks[taskIndex] = updatedTask;

        return updatedTask;
    }



    async delete(id: string): Promise<boolean> {
        const taskIndex = this.tasks.findIndex(
            (task) => task.id === id
        );

        if (taskIndex === -1) {
            return false;
        }

        this.tasks.splice(taskIndex, 1);

        return true;
    }

}

export const taskRepository = new InMemoryTaskRepository();