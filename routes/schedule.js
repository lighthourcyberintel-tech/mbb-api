const express = require("express");
const router = express.Router();
const Schedule = require("../models/Schedule");

router.get("/", async (req, res) => {
  const schedule = await Schedule.find({ isActive: true }).sort({ sortOrder: 1 });
  res.json(schedule);
});

module.exports = router;
