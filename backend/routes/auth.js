const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { auth } = require('../middleware/auth');
const bcrypt = require('bcrypt');
const router = express.Router();

// Registration
router.post('/register', async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  if (!name || !email || !password || !confirmPassword) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  if (password !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match.' });
  }
  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(400).json({ message: 'User already exists.' });
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  res.status(201).json({ message: 'Registration successful', user: { name: user.name, email: user.email } });
});

// Login (email/phone + password)
router.post('/login', async (req, res) => {
  // ...find user, check password, generate/send OTP...
});

// OTP verification
router.post('/verify-otp', async (req, res) => {
  // ...verify OTP, issue JWT...
});

// GDPR: View data
router.get('/me', auth, async (req, res) => {
  res.json({ email: req.user.email, phone: req.user.phone, role: req.user.role });
});

// GDPR: Delete account
router.delete('/me', auth, async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.json({ message: 'Account deleted' });
});

module.exports = router;
