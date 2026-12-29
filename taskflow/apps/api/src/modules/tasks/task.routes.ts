
import { Router } from "express";

import { validateBody } from "../../shared/middleware/validate.js";
import { createTaskSchema , updateTaskSchema } from "./task.schema.js";
import { createTask, getAllTasks, getTaskById , updateTask } from "./task.controller.js";

const router = Router();

router.post(
    "/",
    validateBody(createTaskSchema),
    createTask
);

router.get("/",getAllTasks);

router.get("/:id", getTaskById);

router.patch("/:id", validateBody(updateTaskSchema), updateTask);

export default router;
