const mongoose = require('mongoose');
const User = require('../models/User');
const { register, login } = require('../controllers/authController');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  if (req.method === 'POST') {
    if (req.query.action === 'register') {
      return register(req, res);
    }
    if (req.query.action === 'login') {
      return login(req, res);
    }
    return res.status(400).json({ error: 'Invalid action' });
  }
  res.status(405).json({ error: 'Method not allowed' });
};
