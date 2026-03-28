const express = require("express");
const router = express.Router();
const { uploadImage, uploadPdf } = require("../config/cloudinary");
const { protect } = require("../middleware/auth");

router.post("/image", protect, uploadImage.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ url: req.file.path, publicId: req.file.filename });
});

router.post("/pdf", protect, uploadPdf.single("pdf"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ url: req.file.path, publicId: req.file.filename });
});

module.exports = router;
