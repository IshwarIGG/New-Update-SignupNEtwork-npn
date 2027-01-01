const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('./config/db');
const helmet = require('helmet');
// const rateLimit = require('express-rate-limit');
const { rateLimit } = require('express-rate-limit'); 

const app = express();

// ===== 1. SECURITY HEADERS (FIRST) =====
app.use(helmet());

// ===== 2. CORS (SECOND — before rate limiters!) =====
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (curl/Postman) + your live site + local dev
    callback(null, true);
  },
  credentials: true
}));
// app.use(cors({
//   origin: [
//     'http://localhost:3000',
//     'http://localhost:5000',
//     'http://127.0.0.1:5500',
//     'http://192.168.1.5:3000',
//     'http://192.168.1.5:5000',   // 👈 Added
//     'http://192.168.1.5:5500'    // 👈 Added
//   ],
//   credentials: true
// }));

// ===== 3. BODY PARSERS =====
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));  // 👈 Added

// ===== 4. XSS SANITIZER (Express-5 safe) =====
function sanitizeBody(req, res, next) {
  const scrub = (val) => {
    if (typeof val === 'string') {
      return val.replace(/<\/?script[^>]*>/gi, '').replace(/javascript:/gi, '');
    }
    if (Array.isArray(val)) return val.map(scrub);
    if (val && typeof val === 'object') {
      Object.keys(val).forEach(k => { val[k] = scrub(val[k]); });
      return val;
    }
    return val;
  };
  if (req.body) req.body = scrub(req.body);
  next();
}
app.use(sanitizeBody);

// ===== 5. RATE LIMITERS (AFTER CORS) =====
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Try again in 15 minutes.' }
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { error: 'Too many login attempts. Locked for 15 min.' }
});

app.use('/api/', apiLimiter);
app.use('/api/auth/', authLimiter);

// ===== 6. CONNECT DB =====
connectDB();

// ===== 7. HOME ROUTE (ONLY ONCE) =====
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

// ===== 8. ROUTES =====
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/deals', require('./routes/deals'));
app.use('/api/opportunities', require('./routes/opportunities'));
app.use('/api/applications', require('./routes/applications'));

// ===== 9. HEALTH CHECK =====
app.get('/api/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'Connected ✅' : 'Disconnected ❌';
  res.json({
    server: 'Running ✅',
    database: dbStatus,
    time: new Date().toLocaleString('en-IN')
  });
});

// ===== 10. GLOBAL ERROR HANDLER =====
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.message);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error'
  });
});

// ===== 11. START SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('🌐 Server listening on http://localhost:' + PORT);
  console.log('🔒 Security: Helmet + CORS + Rate Limit + XSS Sanitizer');
});