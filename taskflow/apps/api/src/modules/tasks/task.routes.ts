
import { Router } from "express";
import {validateQuery} from "../../shared/middleware/validate-query.js";
import { validateBody } from "../../shared/middleware/validate.js";
import { createTaskSchema , updateTaskSchema ,getTasksQuerySchema } from "./task.schema.js";
import { createTask, getAllTasks, getTaskById , updateTask, deleteTask } from "./task.controller.js";

const router = Router();

router.post("/",validateBody(createTaskSchema),createTask);

router.get("/",validateQuery(getTasksQuerySchema),getAllTasks);

router.get("/:id", getTaskById);

router.patch("/:id", validateBody(updateTaskSchema), updateTask);

router.delete("/:id", deleteTask);

export default router;
