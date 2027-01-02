import type { CreateTaskInput , UpdateTaskInput , GetTasksQuery   } from "../task.schema.js";

export interface Task {
    id: number;
    title: string;
    description?: string | null;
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
    create(data: CreateTaskInput , createdById: number): Promise<Task>;
    // findById(id: number): Promise<Task | null>;
    // update(id: number, data: UpdateTaskInput): Promise<Task | null>;
    // delete(id: number): Promise<boolean>;
    // findAll(query: GetTasksQuery): Promise<PaginatedTasks>;

}


