const User = require("../models/User");
const Role = require("../models/Role")
const bcrypt = require("bcryptjs");
const validator = require("validator");
const jwt = require("jsonwebtoken")


const createUser = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill the required details",
            })
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email"
            })
        }

        const existingEmail = await User.findOne({ email })
        // const existingEmail = await User.findOne({ password }).explain("executionStats")

        if (existingEmail) {
            return res.status(400).json({
                success: false,
                message: "Email already exist",
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)
        const normalizeEmail = email.toLowerCase().trim();
        // const createdUser = await User.findById(user._id).select("-password")

        const userRole = await Role.findOne({ role: "User" });

        if (!userRole) {
            return res.status(500).json({
                success: false,
                message: "Default role not found"
            });
        }

        const user = await User.create({
            name, email: normalizeEmail, phone, password: hashPassword, role: userRole._id
        })


        res.status(201).json({
            success: true,
            message: "User created Successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in creating a user",
            error: error.message
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: false,
                message: "Please fill the required details"
            })
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password")

        if (!user) {
            return res.status(400).json({
                status: false,
                message: "Invalid email or password"
            })
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if (!isPasswordMatch) {
            return res.status(400).json({
                status: false,
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign({
            id: user._id,
            email: user.email
        }, process.env.JWT_SECRET, {
            expiresIn: "1h"
        })

        user.password = undefined;

        res.status(200).json({
            status: true,
            message: "User logged in successfully",
            token
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Error in login user",
            error: error.message
        })
    }
}

const fetchUserDetails = async (req, res) => {
    try {
        const id = req.user.id

        const userDetails = await User.findById(id).select("-password").populate("role", "permissions");

        res.status(201).json({
            status: true,
            message: "User details fetched",
            userDetails
        })
    } catch (error) {
        res.status(500).json({
            status: false,
            message: "Error in login user",
            error: error.message
        })
    }
}

module.exports = { createUser, loginUser, fetchUserDetails }