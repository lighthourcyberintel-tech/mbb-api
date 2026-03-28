const express = require("express");
const router = express.Router();
const Class = require("../models/Class");

router.get("/", async (req, res) => {
  const classes = await Class.find({ isActive: true }).sort({ createdAt: 1 });
  res.json(classes);
});

module.exports = router;
