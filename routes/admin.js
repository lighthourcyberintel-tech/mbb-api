const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const Content = require("../models/Content");
const Class = require("../models/Class");
const Schedule = require("../models/Schedule");
const Membership = require("../models/Membership");
const Registration = require("../models/Registration");
const Hours = require("../models/Hours");
const Banner = require("../models/Banner");
const Settings = require("../models/Settings");

// Content
router.get("/content", protect, async (req, res) => {
  const items = await Content.find().sort({ page: 1, section: 1 });
  res.json(items);
});
router.put("/content/:id", protect, async (req, res) => {
  const item = await Content.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});
router.post("/content", protect, async (req, res) => {
  const item = await Content.create(req.body);
  res.status(201).json(item);
});

// Classes
router.get("/classes", protect, async (req, res) => {
  const classes = await Class.find().sort({ createdAt: 1 });
  res.json(classes);
});
router.post("/classes", protect, async (req, res) => {
  const item = await Class.create(req.body);
  res.status(201).json(item);
});
router.put("/classes/:id", protect, async (req, res) => {
  const item = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});
router.delete("/classes/:id", protect, async (req, res) => {
  await Class.findByIdAndDelete(req.params.id);
  res.json({ message: "Class deleted" });
});

// Schedule
router.get("/schedule", protect, async (req, res) => {
  const items = await Schedule.find().sort({ dayOfWeek: 1, startTime: 1 });
  res.json(items);
});
router.post("/schedule", protect, async (req, res) => {
  const item = await Schedule.create(req.body);
  res.status(201).json(item);
});
router.put("/schedule/:id", protect, async (req, res) => {
  const item = await Schedule.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});
router.delete("/schedule/:id", protect, async (req, res) => {
  await Schedule.findByIdAndDelete(req.params.id);
  res.json({ message: "Schedule item deleted" });
});

// Memberships
router.get("/memberships", protect, async (req, res) => {
  const items = await Membership.find().sort({ sortOrder: 1 });
  res.json(items);
});
router.post("/memberships", protect, async (req, res) => {
  const item = await Membership.create(req.body);
  res.status(201).json(item);
});
router.put("/memberships/:id", protect, async (req, res) => {
  const item = await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});
router.delete("/memberships/:id", protect, async (req, res) => {
  await Membership.findByIdAndDelete(req.params.id);
  res.json({ message: "Membership deleted" });
});

// Registrations
router.get("/registrations", protect, async (req, res) => {
  const items = await Registration.find().sort({ createdAt: -1 });
  res.json(items);
});
router.put("/registrations/:id", protect, async (req, res) => {
  const item = await Registration.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});
router.delete("/registrations/:id", protect, async (req, res) => {
  await Registration.findByIdAndDelete(req.params.id);
  res.json({ message: "Registration deleted" });
});

// Hours
router.get("/hours", protect, async (req, res) => {
  const items = await Hours.find().sort({ sortOrder: 1 });
  res.json(items);
});
router.put("/hours/:id", protect, async (req, res) => {
  const item = await Hours.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});

// Banners
router.get("/banners", protect, async (req, res) => {
  const items = await Banner.find().sort({ createdAt: -1 });
  res.json(items);
});
router.post("/banners", protect, async (req, res) => {
  const item = await Banner.create(req.body);
  res.status(201).json(item);
});
router.put("/banners/:id", protect, async (req, res) => {
  const item = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});
router.delete("/banners/:id", protect, async (req, res) => {
  await Banner.findByIdAndDelete(req.params.id);
  res.json({ message: "Banner deleted" });
});

// Settings
router.get("/settings", protect, async (req, res) => {
  const items = await Settings.find().sort({ key: 1 });
  res.json(items);
});
router.put("/settings/:id", protect, async (req, res) => {
  const item = await Settings.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});

module.exports = router;
