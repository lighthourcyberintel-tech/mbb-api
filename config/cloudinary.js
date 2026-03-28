const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const imageStorage = new CloudinaryStorage({
  cloudinary,
  params: { folder: "mbb/images", allowed_formats: ["jpg", "jpeg", "png", "webp"] },
});

const pdfStorage = new CloudinaryStorage({
  cloudinary,
  params: { folder: "mbb/pdfs", allowed_formats: ["pdf"], resource_type: "raw" },
});

const uploadImage = multer({ storage: imageStorage });
const uploadPdf = multer({ storage: pdfStorage });

module.exports = { cloudinary, uploadImage, uploadPdf };
