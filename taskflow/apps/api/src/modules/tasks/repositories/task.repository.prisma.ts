import { db } from "../../../prisma/db.js"
// Object Relation Model (ORM) for Prisma is used to interact with the database in a type-safe manner. It allows developers to define models and perform CRUD operations without writing raw SQL queries. In this code snippet, the Prisma ORM is being used to create a new task in the database. The `PrismaTaskRepository` class implements the `TaskRepository` interface and provides a method to create a task using the Prisma ORM. The `create` method takes in task data and the ID of the user who created the task, and it returns a promise that resolves to the newly created task object.

import type { CreateTaskInput } from "../task.schema.js";

import type { Task, TaskRepository, } from "./task.repository.js";


// Create function to create a task in the database using Prisma ORM 
export class PrismaTaskRepository implements TaskRepository {

    async create(
        data: CreateTaskInput,
        createdById: number
    ): Promise<Task> {

        const createdTask = await db.orm.public.Task.create({
            title: data.title,
            description: data.description,
            priority: data.priority,
            status: "TODO",
            createdById,
        });

        return {
            id: createdTask.id,
            title: createdTask.title,
            description: createdTask.description,
            priority: createdTask.priority,
            status: createdTask.status,
            createdAt: createdTask.createdAt.toISOString(),
        };
    }

}

