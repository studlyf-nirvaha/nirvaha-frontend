const Room = require('../models/Room');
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
  if (req.method === 'GET') {
    const rooms = await Room.find();
    return res.status(200).json(rooms);
  }
  if (req.method === 'POST') {
    try {
      const { name } = req.body;
      if (!name) return res.status(400).json({ error: 'Room name is required' });
      const existing = await Room.findOne({ name });
      if (existing) return res.status(400).json({ error: 'Room already exists' });
      const room = new Room({ name });
      await room.save();
      return res.status(201).json(room);
    } catch (err) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
  res.status(405).json({ error: 'Method not allowed' });
};
