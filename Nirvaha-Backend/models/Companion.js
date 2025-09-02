const mongoose = require("mongoose");

const companionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, enum: ["male", "female", "other"], required: true },
  experience: { type: String, required: true },
  availability: { type: String, required: true },
  description: { type: String },
  rating: { type: Number, default: 4.5 },
  image: { type: String }, // emoji or url
  whatsapp: { type: String },
  location: { type: String },
});

module.exports = mongoose.model("Companion", companionSchema);
