const express = require("express");
const router = express.Router();
const Announcement = require("../models/Announcement");

router.get("/", async (req, res) => {
    const items = await Announcement.find();
    res.json(items);
});

router.post("/", async (req, res) => {
    await Announcement.create(req.body);
    res.json({ message: "Announcement Added" });
});

router.delete("/:id", async (req, res) => {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: "Announcement Deleted" });
});

module.exports = router;
