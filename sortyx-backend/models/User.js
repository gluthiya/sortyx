const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  points: { type: Number, default: 0 },
  totalPoints: { type: Number, default: 0 },
  redeemedPoints: { type: Number, default: 0 },
  co2Saved: { type: Number, default: 0 },
  history: { type: Array, default: [] },
  role: { type: String, enum: ['member','admin'], default: 'member' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
