import Task from "../models/Task.js";
import User from "../models/User.js";

// ADMIN: CREATE AND ASSIGN TASK
export const createTask = async (req, res) => {

    try {

        const {
            title,
            description,
            assignedTo,
            priority,
            dueDate
        } = req.body;

        if (!title || !description || !assignedTo) {
            return res.status(400).json({
                message: "Title, description and assigned user are required"
            });
        }

        const user = await User.findOne({
            _id: assignedTo,
            role: "user",
            isActive: true
        });

        if (!user) {
            return res.status(404).json({
                message: "Active user not found"
            });
        }

        const task = await Task.create({

            title,
            description,
            assignedTo,
            assignedBy: req.user._id,
            priority: priority || "medium",
            dueDate

        });

        res.status(201).json({
            message: "Task assigned successfully",
            task
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// ADMIN: GET ALL TASKS
export const getAllTasks = async (req, res) => {

    try {

        const tasks = await Task.find()
            .populate("assignedTo", "name email")
            .populate("assignedBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// USER: GET MY ASSIGNED TASKS
export const getMyTasks = async (req, res) => {

    try {

        const tasks = await Task.find({
            assignedTo: req.user._id
        })
        .populate("assignedBy", "name email")
        .sort({ createdAt: -1 });

        res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// ADMIN: UPDATE TASK DETAILS
export const updateTask = async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const { title, description, priority, dueDate } = req.body;

        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (priority !== undefined) task.priority = priority;
        if (dueDate !== undefined) task.dueDate = dueDate;

        await task.save();

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// USER: UPDATE TASK STATUS
export const updateTaskStatus = async (req, res) => {

    try {

        const { status } = req.body;

        if (!["pending", "in-progress", "completed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid task status"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            assignedTo: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found or not assigned to you"
            });
        }

        task.status = status;

        await task.save();

        res.status(200).json({
            message: "Task status updated successfully",
            task
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// ADMIN: DELETE TASK
export const deleteTask = async (req, res) => {

    try {

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};