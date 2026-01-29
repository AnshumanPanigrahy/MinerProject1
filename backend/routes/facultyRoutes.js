const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");

router.post("/", async (req, res) => {
  const fac = await Faculty.create(req.body);
  res.json(fac);
});

router.get("/", async (req, res) => {
  const data = await Faculty.find();
  res.json(data);
});

router.put("/:id", async (req, res) => {
  const fac = await Faculty.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(fac);
});

router.delete("/:id", async (req, res) => {
  await Faculty.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
