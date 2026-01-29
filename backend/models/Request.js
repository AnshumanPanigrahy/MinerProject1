const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    status: {
        type: String,
        default: "pending"
    }
});

module.exports = mongoose.model("Request", requestSchema);
