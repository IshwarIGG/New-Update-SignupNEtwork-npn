const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const router = express.Router();

const generateCode = () => String(Math.floor(100000 + Math.random() * 900000));

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const b = req.body;
    const owner = b.owner || b.fullName || '';
    const name = b.name || b.businessName || '';
    const city = b.city || '';
    const type = b.type || b.bizType || 'Retailer / Buyer';
    const phone = b.phone || b.contact || '';
    const email = (b.email || '').trim().toLowerCase();
    const password = b.password || '';

    if (!owner || !name || !city || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }
    if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      return res.status(400).json({ error: 'Password needs uppercase, lowercase, number and special character' });
    }

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const hash = bcrypt.hashSync(password, 10);   // hashed HERE, not in a hook
    const code = generateCode();

    const user = await User.create({
      owner, name, city, type, phone, email,
      passwordHash: hash,
      verificationCode: code
    });

    console.log('📧 Verification code for ' + email + ': ' + code);
    res.status(201).json({
      message: 'Account created. Please verify your email.',
      userId: user._id,
      demoCode: code
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/verify
router.post('/verify', async (req, res) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ email: (email || '').trim().toLowerCase() });
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.verificationCode !== code) return res.status(400).json({ error: 'Invalid verification code' });

    user.emailVerified = true;
    user.verificationCode = '';
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({
      message: 'Email verified successfully!',
      token,
      user: { id: user._id, owner: user.owner, name: user.name, city: user.city, email: user.email, emailVerified: true, plan: user.plan }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || '').trim().toLowerCase() });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({
      message: 'Welcome back, ' + user.owner + '!',
      token,
      user: { id: user._id, owner: user.owner, name: user.name, type: user.type, city: user.city, state: user.state, phone: user.phone, email: user.email, emailVerified: user.emailVerified, gst: user.gst, plan: user.plan, description: user.description }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// POST /api/auth/profile — Update user profile (Protected)
router.post('/profile', require('../middleware/auth'), async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Update fields from request body
    const { owner, name, type, city, state, phone, gst, description } = req.body;
    
    if (owner) user.owner = owner;
    if (name) user.name = name;
    if (type) user.type = type;
    if (city) user.city = city;
    if (state !== undefined) user.state = state;
    if (phone) user.phone = phone;
    if (gst !== undefined) user.gst = gst; // This is the key for 100% verification
    if (description !== undefined) user.description = description;

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        owner: user.owner,
        name: user.name,
        type: user.type,
        city: user.city,
        state: user.state,
        phone: user.phone,
        email: user.email,
        gst: user.gst,
        plan: user.plan,
        description: user.description,
        emailVerified: user.emailVerified
      }
    });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;