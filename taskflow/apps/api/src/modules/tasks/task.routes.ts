
import { Router } from "express";

import { validateBody } from "../../shared/middleware/validate.js";
import { createTaskSchema } from "./task.schema.js";
import { createTask } from "./task.controller.js";

const router = Router();

router.post(
    "/",
    validateBody(createTaskSchema),
    createTask
);

export default router;
