const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  owner: { type: String, required: true },
  name: { type: String, required: true},
  type: { type: String, enum: ['Retailer / Buyer', 'Distributor', 'Warehouse', 'Manufacturer', 'Both'], default: 'Retailer / Buyer' },
  city: { type: String, required: true },
  state: { type: String, default: '' },
  phone: { type: String, default: '' },
  email: { type: String, required: true, unique: true },
  emailVerified: { type: Boolean, default: false },
  verificationCode: { type: String, default: '' },
  gst: { type: String, default: '' },
  plan: { type: String, enum: ['', 'Silver Crown', 'Gold Crown', 'Platinum Crown'], default: '' },
  passwordHash: { type: String, required: true },
  description: { type: String, default: '' }
}, { timestamps: true });

// ✅ FIXED: Remove 'next' parameter from async function
userSchema.pre('save', async function () {
  if (!this.isModified('passwordHash')) return;
  this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
});

// Method to check if entered password matches the hashed password
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

module.exports = mongoose.model('User', userSchema);