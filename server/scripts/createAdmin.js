import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const createAdmin = async () => {

    try {

        await connectDB();

        const email = "admin@gmail.com";
        const password = "Admin@12345";

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Admin already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({

            name: "System Admin",
            email,
            password: hashedPassword,
            role: "admin"

        });

        console.log("Admin created successfully");

    } catch (error) {

        console.error(error);

    } finally {

        await mongoose.disconnect();

    }
};

createAdmin();