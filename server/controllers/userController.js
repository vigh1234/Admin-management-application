import User from "../models/User.js";
import bcrypt from "bcryptjs";

// CREATE USER
export const createUser = async (req, res) => {

    try {

        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please provide name, email and password"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({

            name,
            email: email.toLowerCase(),
            password: hashedPassword,

            // Only an admin can create another admin
            role: role === "admin" ? "admin" : "user"

        });

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// GET ALL USERS
export const getAllUsers = async (req, res) => {

    try {

        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: users.length,
            users
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// GET SINGLE USER
export const getUserById = async (req, res) => {

    try {

        const user = await User.findById(req.params.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ user });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// UPDATE USER
export const updateUser = async (req, res) => {

    try {

        const { name, email, role, isActive } = req.body;

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (email) {
            const normalizedEmail = email.toLowerCase();

            const duplicate = await User.findOne({
                email: normalizedEmail,
                _id: { $ne: user._id }
            });

            if (duplicate) {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

            user.email = normalizedEmail;
        }

        if (name !== undefined) user.name = name;
        if (role !== undefined) {
            if (!["admin", "user"].includes(role)) {
                return res.status(400).json({
                    message: "Invalid role"
                });
            }

            user.role = role;
        }

        if (isActive !== undefined) {
            if (typeof isActive !== "boolean") {
                return res.status(400).json({
                    message: "isActive must be a boolean"
                });
            }

            user.isActive = isActive;
        }

        await user.save();

        res.status(200).json({
            message: "User updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isActive: user.isActive
            }
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// DEACTIVATE USER
export const deactivateUser = async (req, res) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user._id.equals(req.user._id)) {
            return res.status(400).json({
                message: "You cannot deactivate your own account"
            });
        }

        user.isActive = false;

        await user.save();

        res.status(200).json({
            message: "User deactivated successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};