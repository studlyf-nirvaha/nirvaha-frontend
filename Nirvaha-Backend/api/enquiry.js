const Enquiry = require('../models/Enquiry');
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
  if (req.method === 'POST') {
    try {
      const data = req.body;
      const enquiry = new Enquiry(data);
      await enquiry.save();
      return res.status(201).json({ success: true });
    } catch (err) {
      return res.status(500).json({ success: false, error: 'Failed to save enquiry' });
    }
  }
  res.status(405).json({ error: 'Method not allowed' });
};
