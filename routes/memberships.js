const express = require("express");
const router = express.Router();
const Membership = require("../models/Membership");

router.get("/", async (req, res) => {
  const memberships = await Membership.find({ isActive: true }).sort({ sortOrder: 1 });
  res.json(memberships);
});

module.exports = router;
