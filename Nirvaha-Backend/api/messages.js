const Message = require('../models/Message');
const dbConnect = require('../lib/dbConnect');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  await dbConnect();
  const { roomId } = req.query;
  if (!roomId) return res.status(400).json({ error: 'roomId required' });

  if (req.method === 'GET') {
    try {
      const messages = await Message.find({ room: roomId }).sort({ timestamp: 1 });
      return res.status(200).json(messages);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch messages' });
    }
  }
  if (req.method === 'POST') {
    try {
      const { username, text } = req.body;
      const newMessage = new Message({ room: roomId, username, text });
      await newMessage.save();
      return res.status(201).json(newMessage);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to post message' });
    }
  }
  res.status(405).json({ error: 'Method not allowed' });
};
