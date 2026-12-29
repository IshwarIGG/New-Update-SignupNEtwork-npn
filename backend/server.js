const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(cors());
//app.use(express.json());
app.use(express.json({ limit: '10mb' }));              // 👈 was default 100kb → 413
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Connect to MongoDB
connectDB();
app.get('/', (req, res) => {
  res.json({
    message: '🚀 SignUpAlpha Backend is running!',
    version: '1.0.0',
    endpoints: {
      signup: 'POST /api/auth/signup',
      verify: 'POST /api/auth/verify',
      login: 'POST /api/auth/login',
      me: 'GET /api/auth/me (protected)',
      health: 'GET /api/health'
    }
  });
});

// Mount Auth Routes
app.use('/api/auth', require('./routes/auth'));
//app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));   // 👈 ADD THIS
app.use('/api/deals', require('./routes/deals')); 
app.use('/api/opportunities', require('./routes/opportunities')); 
app.use('/api/applications', require('./routes/applications'));
// Home route
app.get('/', (req, res) => {
  res.json({
    message: '🚀 SignUpAlpha Backend is running!',
    version: '1.0.0',
    endpoints: {
      signup: 'POST /api/auth/signup',
      verify: 'POST /api/auth/verify',
      login: 'POST /api/auth/login',
      me: 'GET /api/auth/me (protected)',
      health: 'GET /api/health'
    }
  });
});

// Health check — tests DB connection
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'Connected ✅' : 'Disconnected ❌';
  res.json({
    server: 'Running ✅',
    database: dbStatus,
    time: new Date().toLocaleString('en-IN')
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('🌐 Server listening on http://localhost:' + PORT);
});