const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const facultySchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  dept: String,
  empId: { type: String },     // FIXED
  password: { type: String },  // ADDED to match hashing
}, { timestamps: true });

facultySchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

facultySchema.methods.comparePassword = async function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model("Faculty", facultySchema);
