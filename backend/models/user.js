const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'member'], default: 'member' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  otp: { type: String },
  otpExpires: { type: Date },
  points: { type: Number, default: 0 },
  totalPoints: { type: Number, default: 0 },
  redeemedPoints: { type: Number, default: 0 },
  history: [{
    type: { type: String },
    points: Number,
    code: String,
    date: Date
  }]
}, { timestamps: true });

// Password encryption
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

UserSchema.methods.comparePassword = function(candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', UserSchema);
