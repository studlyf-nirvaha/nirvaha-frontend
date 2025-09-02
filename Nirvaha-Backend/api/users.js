const User = require('../models/User');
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
    try {
      const users = await User.find({}, '-password'); // Exclude password field
      return res.status(200).json(users);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch users' });
    }
  }
  res.status(405).json({ error: 'Method not allowed' });
};
