require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  try {
    const u = new User({
      owner: 'Test', name: 'Test', city: 'Test',
      email: 'hooktest_' + Date.now() + '@example.com',
      passwordHash: 'Password@123'
    });
    await u.save();
    console.log('MODEL SAVE OK  ->  User.js is fine. The bug is in routes/auth.js');
    process.exit(0);
  } catch (e) {
    console.log('MODEL SAVE ERROR ->', e.message);
    process.exit(1);
  }
})();