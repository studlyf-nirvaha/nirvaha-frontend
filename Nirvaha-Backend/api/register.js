const { register } = require('../controllers/authController');
const dbConnect = require('../lib/dbConnect');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  await dbConnect();
  if (req.method === 'POST') {
    return register(req, res);
  }
  res.status(405).json({ message: 'Method Not Allowed' });
};
