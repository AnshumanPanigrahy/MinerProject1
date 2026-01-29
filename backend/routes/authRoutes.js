const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const ADMIN = {
  email: "admin@gmail.com",
  password: bcrypt.hashSync("admin123", 10), // hashed password
  role: "admin"
};

router.post("/adminlogin", async (req, res) => {
  const { email, password } = req.body;

  try {
    // --- Admin Login ---
    if (email === ADMIN.email) {
      const match = await bcrypt.compare(password, ADMIN.password);
      if (!match) return res.status(401).json({ error: "Invalid password" });

      const token = jwt.sign({ email, role: "admin" }, process.env.JWT_SECRET);
      return res.json({ message: "Admin Login Successful", token });
    }

    // --- Student Login ---
    let user = await Student.findOne({ email });
    if (user) {
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ error: "Invalid password" });

      const token = jwt.sign({ id: user._id, role: "student" }, process.env.JWT_SECRET);
      return res.json({ message: "Student Login Successful", token });
    }

    // --- Faculty Login ---
    user = await Faculty.findOne({ email });
    if (user) {
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ error: "Invalid password" });

      const token = jwt.sign({ id: user._id, role: "faculty" }, process.env.JWT_SECRET);
      return res.json({ message: "Faculty Login Successful", token });
    }

    res.status(404).json({ error: "User not found" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

module.exports = router;
