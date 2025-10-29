const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this';

// simple auth middleware
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// GET /api/users/me
router.get('/me', auth, async (req, res) => {
  const user = await User.findById(req.userId).select('-password');
  if (!user) return res.status(404).json({ message: 'Not found' });
  res.json(user);
});

// PUT /api/users/:id/points  => update points (admin or owner)
router.put('/:id/points', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { pointsDelta, co2Delta, details } = req.body;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // update points and history
    user.points = Math.max(0, (user.points || 0) + (pointsDelta || 0));
    user.totalPoints = (user.totalPoints || 0) + Math.max(0, (pointsDelta || 0));
    user.co2Saved = (user.co2Saved || 0) + (co2Delta || 0);
    if (details) user.history = user.history || [], user.history.unshift({ timestamp: new Date(), points: pointsDelta, details });

    await user.save();
    res.json({ points: user.points, totalPoints: user.totalPoints, co2Saved: user.co2Saved });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
