
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  owner: { type: String, required: true },
  name: { type: String, required: true },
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

userSchema.pre('save', function (next) {
  if (!this.isModified('passwordHash')) return next();
  const pw = this.passwordHash;
  if (pw.length < 8) {
    return next(new Error('Password must be at least 8 characters.'));
  }
  var hasLower = false, hasUpper = false, hasDigit = false, hasSpecial = false;
  for (var i = 0; i < pw.length; i++) {
    var c = pw[i];
    if (c >= 'a' && c <= 'z') hasLower = true;
    if (c >= 'A' && c <= 'Z') hasUpper = true;
    if (c >= '0' && c <= '9') hasDigit = true;
    if (c === '@' || c === '$' || c === '!' || c === '%' || c === '*' || c === '?' || c === '&') hasSpecial = true;
  }
  if (!hasLower || !hasUpper || !hasDigit || !hasSpecial) {
    return next(new Error('Password needs uppercase, lowercase, number and special character.'));
  }
  var salt = bcrypt.genSaltSync(10);
  this.passwordHash = bcrypt.hashSync(this.passwordHash, salt);
  next();
});

userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

module.exports = mongoose.model('User', userSchema);
