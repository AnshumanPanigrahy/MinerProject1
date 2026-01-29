const express = require("express");
const router = express.Router();
const Club = require("../models/club");

router.post("/", async (req, res) => {
  const club = await Club.create(req.body);
  res.json(club);
});

router.get("/", async (req, res) => {
  const data = await Club.find();
  res.json(data);
});

router.put("/:id", async (req, res) => {
  const club = await Club.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(club);
});

router.delete("/:id", async (req, res) => {
  await Club.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
