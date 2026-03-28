const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  instructor: { type: String, default: "Abreanna Parker" },
  duration: { type: Number, default: 60 },
  level: { type: String, default: "All Levels" },
  capacity: { type: Number, default: 15 },
  imageUrl: { type: String, default: "" },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

classSchema.set("toJSON", {
  transform: (_, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; return ret; }
});

module.exports = mongoose.model("Class", classSchema);
