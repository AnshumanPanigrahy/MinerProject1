const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema({
  name: String,
  desc: String,
  faculty: String, // faculty ID or Name
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Club", clubSchema);
