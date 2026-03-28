const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
  className: { type: String, required: true },
  instructor: { type: String, default: "Abreanna Parker" },
  dayOfWeek: { type: String, required: true },
  startTime: { type: String, required: true },
  duration: { type: Number, default: 60 },
  capacity: { type: Number, default: 15 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

scheduleSchema.set("toJSON", {
  transform: (_, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; return ret; }
});

module.exports = mongoose.model("Schedule", scheduleSchema);
