const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  username: String,
  text: String,
  room: { type: String, default: 'general' },
  timestamp: { type: Date, default: Date.now }
});

// TTL index — 6 hours
messageSchema.index({ timestamp: 1 }, { expireAfterSeconds: 21600 });

module.exports = mongoose.model('Message', messageSchema);
