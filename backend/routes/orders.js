const router = require('express').Router();
const mongoose = require('mongoose');                          // 👈 THIS WAS MISSING
const Order = require('../models/Order');
const authMiddleware = require('../middleware/auth');

// GET /api/orders — Fetch orders for the logged-in user (as buyer OR seller)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ buyer: req.user._id }, { seller: req.user._id }]
    }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/orders — Create a new order (usually from an accepted deal)
router.post('/', authMiddleware, async (req, res) => {
  try {
    console.log('📦 Creating order with data:', req.body);

    const orderData = {
      ...req.body,
      buyer: req.user._id,
      buyerName: req.user.name || req.user.owner
    };

    // Validate seller field if present
    if (orderData.seller && !mongoose.Types.ObjectId.isValid(orderData.seller)) {
      console.warn('⚠️ Invalid seller ObjectId:', orderData.seller);
      delete orderData.seller;
    }

    // Validate productId if present
    if (orderData.productId && !mongoose.Types.ObjectId.isValid(orderData.productId)) {
      delete orderData.productId;
    }

    const order = await Order.create(orderData);
    console.log('✅ Order created:', order._id);
    res.status(201).json(order);
  } catch (err) {
    console.error('❌ Order creation error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/orders/:id/status — Update status (e.g., Mark as Delivered)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });

    order.status = req.body.status;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;