const express = require("express");
const router = express.Router();
const Event = require("../models/event");

router.get("/", async (req, res) => {
    const events = await Event.find();
    res.json(events);
});

router.post("/", async (req, res) => {
    await Event.create(req.body);
    res.json({ message: "Event Added" });
});

router.delete("/:id", async (req, res) => {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event Deleted" });
});

module.exports = router;

