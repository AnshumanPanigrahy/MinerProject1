process.on('uncaughtException', (err) => {
    console.log("🔥 REAL ERROR:", err);
});

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require('path');

const studentRoutes = require("./routes/studentRoutes");
const facultyRoutes = require("./routes/facultyRoutes");
const clubRoutes = require("./routes/clubRoutes");

require("./routes/authRoutes");


dotenv.config();


const app = express();
const corsOptions = {
  origin: "*",
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type,Authorization"
};
app.use(cors({
  origin: "*",
  methods: "GET,POST,PUT,DELETE",
  allowedHeaders: "Content-Type,Authorization"

}));

app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("Mongo Error:", err));


// ROUTES
//app.use("/api/user", require("./routes/userRoutes"));
//app.use("/api/events", require("./routes/eventRoutes"));
//app.use("/api/announcements", require("./routes/announcementRoutes"));
//app.use("/api/requests", require("./routes/requestRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/faculties", require("./routes/facultyRoutes"));
app.use("/api/clubs", require("./routes/clubRoutes"));
app.use("/api/user",require("./routes/userRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));

app.get("/", (req, res) => {
  res.send(path.join(__dirname, "../public/adminmodule.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running http://localhost:${PORT}`));
//app.listen(process.env.PORT || 5000, () => {
    //console.log(`Server running on port ${process.env.PORT || 5000}`);
//});

//const PORT = process.env.PORT || 5000;
//app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


