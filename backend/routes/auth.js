const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Helper to generate 6-digit code (matches your frontend's generateVerificationCode)
const generateCode = () => String(Math.floor(100000 + Math.random() * 900000));

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { owner, name, city, type, email, password } = req.body;

    // Validation (same rules as your utils.js validateAuth)
    if (!owner || !name || !city || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    if (password.length < 4) {
      return res.status(400).json({ error: 'Password must be at least 4 characters' });
    }

    // Check if email already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const code = generateCode();

    const user = await User.create({
      owner, name, city,
      type: type || 'Retailer / Buyer',
      email,
      passwordHash: password,   // auto-hashed by User model
      verificationCode: code
    });

    // TODO: Replace console.log with real Nodemailer email later
    console.log('📧 Verification code for ' + email + ': ' + code);

    res.status(201).json({
      message: 'Account created. Please verify your email.',
      userId: user._id,
      demoCode: code   // Remove in production — for testing only
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/verify
router.post('/verify', async (req, res) => {
  try {
    const { email, code } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.verificationCode !== code) {
      return res.status(400).json({ error: 'Invalid verification code' });
    }

    user.emailVerified = true;
    user.verificationCode = '';
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Email verified successfully!',
      token,
      user: {
        id: user._id,
        owner: user.owner,
        name: user.name,
        city: user.city,
        email: user.email,
        emailVerified: true,
        plan: user.plan
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid credentials' });

    if (!user.emailVerified) {
      return res.status(403).json({ error: 'Please verify your email first' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Welcome back, ' + user.owner + '!',
      token,
      user: {
        id: user._id,
        owner: user.owner,
        name: user.name,
        type: user.type,
        city: user.city,
        state: user.state,
        phone: user.phone,
        email: user.email,
        emailVerified: true,
        gst: user.gst,
        plan: user.plan,
        description: user.description
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/auth/me — protected route (requires token)
router.get('/me', require('../middleware/auth'), async (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;