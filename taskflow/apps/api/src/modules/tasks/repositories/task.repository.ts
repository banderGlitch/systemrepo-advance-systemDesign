import type { CreateTaskInput , UpdateTaskInput , GetTasksQuery   } from "../task.schema.js";

export interface Task {
    id: string;
    title: string;
    description: string;
    priority: "LOW" | "MEDIUM" | "HIGH";
    status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
    createdAt: string;
}


export interface PaginatedTasks {
    tasks: Task[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface TaskRepository {
    create(data: CreateTaskInput): Promise<Task>;
    findById(id: string): Promise<Task | null>;
    update(id: string, data: UpdateTaskInput): Promise<Task | null>;
    delete(id: string): Promise<boolean>;
    findAll(query: GetTasksQuery): Promise<PaginatedTasks>;

}


