const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema({
  page: { type: String, required: true },
  section: { type: String, required: true },
  type: { type: String, enum: ["text", "image"], default: "text" },
  value: { type: String, required: true },
  label: { type: String },
}, { timestamps: true });

contentSchema.index({ page: 1, section: 1 }, { unique: true });

contentSchema.set("toJSON", {
  transform: (_, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; return ret; }
});

module.exports = mongoose.model("Content", contentSchema);
