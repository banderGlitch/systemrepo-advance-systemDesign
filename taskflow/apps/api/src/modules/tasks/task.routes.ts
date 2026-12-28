
import { Router } from "express";

import { validateBody } from "../../shared/middleware/validate.js";
import { createTaskSchema } from "./task.schema.js";
import { createTask, getAllTasks, getTaskById } from "./task.controller.js";

const router = Router();

router.post(
    "/",
    validateBody(createTaskSchema),
    createTask
);

router.get("/",getAllTasks);

router.get("/:id", getTaskById);

export default router;
