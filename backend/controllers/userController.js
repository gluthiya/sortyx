const User = require('../models/User');

// Example: 1 point = 0.06 kg CO2 saved (EPA PET bottle)
const CO2_PER_POINT = 0.06;

// Register or find user by email
exports.registerUser = async (req, res) => {
  const { email, name } = req.body;

  try {
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ email, name });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Earn points
exports.earnPoints = async (req, res) => {
  try {
    const { email, code } = req.body;
    let points = 1;
    if (typeof code === 'string' && code.startsWith('PTS')) {
      points = parseInt(code.replace('PTS', ''), 10) || 1;
    }
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.points = (user.points || 0) + points;
    user.totalPoints = (user.totalPoints || 0) + points;
    user.history = user.history || [];
    user.history.unshift({
      type: 'scan',
      points,
      code,
      date: new Date()
    });
    await user.save();
    res.json({
      points: { current: user.points, total: user.totalPoints, redeemed: user.redeemedPoints || 0 },
      co2Saved: (user.totalPoints * CO2_PER_POINT).toFixed(2),
      history: user.history
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user data
exports.getUser = async (req, res) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({
      points: user.points || 0,
      totalPoints: user.totalPoints || 0,
      redeemedPoints: user.redeemedPoints || 0,
      co2Saved: ((user.totalPoints || 0) * CO2_PER_POINT).toFixed(2),
      history: user.history || []
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
