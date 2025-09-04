const mongoose = require("mongoose");

const companionRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  gender: { type: String, enum: ["male", "female", "other"], required: true },
  specialization: { type: String, required: true },
  availability: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  whatsapp: { type: String },
  status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
  reviewedBy: { type: String }, // admin email or id
  reviewedAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("CompanionRequest", companionRequestSchema);
