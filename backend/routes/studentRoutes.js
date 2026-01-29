const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// ADD STUDENT
router.post("/", async (req, res) => {
  try {
    if (!req.body.password) {
      req.body.password = "123456"; // default
    }

    const student = await Student.create(req.body);

    res.status(201).json({
      message: "Student Added Successfully",
      student
    });
  } catch (error) {
    console.log("🔥 REAL STUDENT ERROR:", error);
    return res.status(400).json({
      message: error?.message,
      error
    });
  }  
});

// UPDATE STUDENT
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ message: "Student Updated Successfully", student });
  } catch (error) {
    res.status(500).json({ error: "Failed to update student" });
  }
});

// GET ALL STUDENTS
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// DELETE STUDENT
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    res.json({ message: "Student Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete student" });
  }
});



module.exports = router;
