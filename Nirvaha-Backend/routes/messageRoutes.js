const express = require('express');
const Message = require('../models/Message');
const router = express.Router();

// Post a message to a room
router.post('/:roomId/messages', async (req, res) => {
  try {
    const { name, email, mobile, message } = req.body;
    const { roomId } = req.params;
    const newMessage = new Message({
      room: roomId,
      name,
      email,
      mobile,
      message,
    });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ error: 'Failed to post message' });
  }
});

// Get all messages for a room
router.get('/:roomId/messages', async (req, res) => {
  try {
    const { roomId } = req.params;
    const messages = await Message.find({ room: roomId }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

module.exports = router; 