const express = require("express");
const router = express.Router();
const Content = require("../models/Content");

router.get("/:page", async (req, res) => {
  const items = await Content.find({ page: req.params.page });
  const content = {};
  items.forEach(item => { content[item.section] = item.value; });
  res.json(content);
});

module.exports = router;
