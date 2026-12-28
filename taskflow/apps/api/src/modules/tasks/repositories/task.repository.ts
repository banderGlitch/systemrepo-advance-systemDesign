import type { CreateTaskInput } from "../task.schema.js";

export interface Task {
    id: string;
    title: string;
    description: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    status: "TODO";
    createdAt: string;
}

export interface TaskRepository {
    create(data: CreateTaskInput): Promise<Task>;
    findAll(): Promise<Task[]>;
    findById(id: string): Promise<Task | null>;
}