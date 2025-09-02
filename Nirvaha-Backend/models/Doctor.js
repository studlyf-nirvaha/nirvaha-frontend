// models/Doctor.js
const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  specialization: { type: String, required: true },
  experience: { type: String },
  rating: { type: Number, default: 0 },
  description: { type: String },
  image: { type: String },
  role: { type: String, default: 'doctor' },

  // NEW: Weekly availability (Monday=1 .. Sunday=7)
  weeklyAvailability: [{
    dayOfWeek: { type: Number, required: true },
    isAvailable: { type: Boolean, default: false },
    startTime: { type: String, default: "09:00" },
    endTime: { type: String, default: "17:00" }
  }],

  // NEW: Date-specific availability overrides
  dateSpecificAvailability: [{
    date: { type: String, required: true }, // 'YYYY-MM-DD'
    isAvailable: { type: Boolean, default: true },
    startTime: { type: String, default: "09:00" },
    endTime: { type: String, default: "17:00" }
  }]

}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
