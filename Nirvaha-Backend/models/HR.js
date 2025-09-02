const mongoose = require('mongoose');

const hrSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: { type: String },
  phone: { type: String },
  location: { type: String },
  experience: { type: String },
  image: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('HR', hrSchema);
