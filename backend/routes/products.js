const router = require('express').Router();
const Product = require('../models/Product');
const authMiddleware = require('../middleware/auth');

// GET /api/products  (public)
router.get('/', async (req, res) => {
  try {
    const { q, city, category, type } = req.query;
    const filter = {};
    if (q)        filter.$text = { $search: q };
    if (city)     filter.city = city;
    if (category) filter.category = category;
    if (type)     filter.type = type;
    const items = await Product.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json(items);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/products  — create (saves owner email!)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      seller:      req.user._id,
      sellerName:  req.user.name || req.user.owner,
      sellerEmail: req.user.email,          // 👈 NEW
      sellerId:    String(req.user._id)
    });
    res.status(201).json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PUT /api/products/:id
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (String(product.seller) !== String(req.user._id))
      return res.status(403).json({ error: 'Not your product' });
    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// PATCH /api/products/:id/status  — Pause / Publish  👈 NEW (fixes pause-vanish bug)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (String(product.seller) !== String(req.user._id))
      return res.status(403).json({ error: 'Not your product' });
    product.status = product.status === 'Paused' ? 'Published' : 'Paused';
    await product.save();
    res.json({ _id: product._id, status: product.status });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// DELETE /api/products/:id
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (String(product.seller) !== String(req.user._id))
      return res.status(403).json({ error: 'Not your product' });
    await product.deleteOne();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;