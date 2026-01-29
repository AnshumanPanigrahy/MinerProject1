const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const SECRET_KEY = "SUPERSECRETKEY"; // Add to env later!

// REGISTER USER
router.post("/register", async (req, res) => {
    try {
        const { username, password, role } = req.body;

        if (!username || !password || !role) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existing = await User.findOne({ username });
        if (existing) return res.json({ message: "User Exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            password: hashedPassword,
            role
        });

        res.json({ message: "Registration Successful" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// LOGIN USER
router.post("/login", async (req, res) => {
    try {
        const { username, password, role } = req.body;

        const user = await User.findOne({ username, role });
        if (!user) return res.json({ message: "Invalid Credentials" });

        const validPass = await bcrypt.compare(password, user.password);
        if (!validPass) return res.json({ message: "Invalid Credentials" });

        const token = jwt.sign(
            { id: user._id, role: user.role },
            SECRET_KEY,
            { expiresIn: "1d" }
        );

        user.token = token;
        await user.save();

        res.json({
            message: "Login Successful",
            role: user.role,
            token,
            username: user.username
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
