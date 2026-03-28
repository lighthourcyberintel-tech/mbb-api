const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema({
  message: { type: String, required: true },
  type: { type: String, enum: ["info", "promo", "alert"], default: "info" },
  isActive: { type: Boolean, default: false },
  link: { type: String },
  linkText: { type: String },
}, { timestamps: true });

bannerSchema.set("toJSON", {
  transform: (_, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; return ret; }
});

module.exports = mongoose.model("Banner", bannerSchema);
