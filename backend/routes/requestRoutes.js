const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

router.get("/", async (req, res) => {
    const data = await Request.find();
    res.json(data);
});

router.post("/", async (req, res) => {
    const request = new Request(req.body);
    await request.save();
    res.json({ message: "Request Saved" });
});

router.put("/:id", async (req, res) => {
    await Request.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Request Updated" });
});

router.delete("/:id", async (req, res) => {
    await Request.findByIdAndDelete(req.params.id);
    res.json({ message: "Request Deleted" });
});

module.exports = router;
