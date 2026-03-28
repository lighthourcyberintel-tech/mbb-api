const mongoose = require("mongoose");

const hoursSchema = new mongoose.Schema({
  day: { type: String, required: true, unique: true },
  open: { type: String },
  close: { type: String },
  isClosed: { type: Boolean, default: false },
  sortOrder: { type: Number, default: 0 },
}, { timestamps: true });

hoursSchema.set("toJSON", {
  transform: (_, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; return ret; }
});

module.exports = mongoose.model("Hours", hoursSchema);
