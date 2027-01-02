import type { CreateTaskInput, UpdateTaskInput, GetTasksQuery } from "../task.schema.js";
import type { PaginatedTasks, Task, TaskRepository } from "./task.repository.js";
// memory repository for tasks
// just to replicate this database
class InMemoryTaskRepository implements TaskRepository {
    private tasks: Task[] = [];
    private nextId: number = 1;

    async create(data: CreateTaskInput): Promise<Task> {
        const task: Task = {
            id: this.nextId++,
            title: data.title,
            description: data.description,
            priority: data.priority,
            status: "TODO",
            createdAt: new Date().toISOString(),
        };

        this.tasks.push(task);

        return task;
    }

    async findById(id: number): Promise<Task | null> {
        const task = this.tasks.find((task) => task.id === id);
        return task ?? null;
    }



    async findAll(query: GetTasksQuery): Promise<PaginatedTasks> {
        const {
            page,
            limit,
            status,
            priority,
            sortBy,
            sortOrder,
            search,
        } = query;

        // 1. Filter tasks
        let filteredTasks = [...this.tasks];

        if (search) {
            const searchTerm = search.toLowerCase();

            filteredTasks = filteredTasks.filter((task) =>
                task.title.toLowerCase().includes(searchTerm) ||
                (task.description?.toLowerCase().includes(searchTerm) ?? false)
            );
        }

        if (status) {
            filteredTasks = filteredTasks.filter(
                (task) => task.status === status
            );
        }

        if (priority) {
            filteredTasks = filteredTasks.filter(
                (task) => task.priority === priority
            );
        }

        // 2. Sort tasks
        filteredTasks.sort((a, b) => {
            let comparison = 0;

            if (sortBy === "createdAt") {
                comparison = a.createdAt.localeCompare(b.createdAt);
            } else if (sortBy === "title") {
                comparison = a.title.localeCompare(b.title);
            } else if (sortBy === "priority") {
                const priorityOrder = {
                    LOW: 1,
                    MEDIUM: 2,
                    HIGH: 3,
                };

                comparison =
                    priorityOrder[a.priority] - priorityOrder[b.priority];
            }

            return sortOrder === "asc" ? comparison : -comparison;
        });

        // 3. Calculate pagination
        const total = filteredTasks.length;
        const totalPages = Math.ceil(total / limit);
        const skip = (page - 1) * limit;

        // 4. Get current page records
        const paginatedTasks = filteredTasks.slice(skip, skip + limit);

        return {
            tasks: paginatedTasks,
            total,
            page,
            limit,
            totalPages,
        };
    }

    async update(
        id: number,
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



    async delete(id: number): Promise<boolean> {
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