import express from "express";

import {
    createTask,
    getAllTasks,
    getMyTasks,
    updateTask,
    updateTaskStatus,
    deleteTask
} from "../controllers/taskController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(protect);

// Admin routes
router.post("/", authorizeRoles("admin"), createTask);

router.get("/", authorizeRoles("admin"), getAllTasks);

router.put("/:id", authorizeRoles("admin"), updateTask);

router.delete("/:id", authorizeRoles("admin"), deleteTask);

// User routes
router.get("/my-tasks", authorizeRoles("user"), getMyTasks);

router.patch(
    "/:id/status",
    authorizeRoles("user"),
    updateTaskStatus
);

export default router;