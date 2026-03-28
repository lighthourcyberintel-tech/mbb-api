const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  membershipId: { type: mongoose.Schema.Types.ObjectId, ref: "Membership" },
  membershipName: { type: String },
  status: { type: String, enum: ["pending", "active", "cancelled"], default: "pending" },
  notes: { type: String },
}, { timestamps: true });

registrationSchema.set("toJSON", {
  transform: (_, ret) => { ret.id = ret._id; delete ret._id; delete ret.__v; return ret; }
});

module.exports = mongoose.model("Registration", registrationSchema);
