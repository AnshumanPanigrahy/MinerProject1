const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: false },
  roll: { type: String, required: false },
  email: { type: String, required: false },
  course: { type: String, required: false },
  role: { type: String, default: "student" },
});
module.exports = mongoose.model("Student", studentSchema);
