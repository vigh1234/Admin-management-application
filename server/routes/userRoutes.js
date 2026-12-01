import express from "express";

import {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deactivateUser
} from "../controllers/userController.js";

import protect from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

// Only admin can manage users
router.use(authorizeRoles("admin"));

router.post("/", createUser);

router.get("/", getAllUsers);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.patch("/:id/deactivate", deactivateUser);

export default router;