const router = require('express').Router();
const Deal = require('../models/Deal');
const authMiddleware = require('../middleware/auth');

// GET /api/deals — Fetch all deals for the logged-in user (as buyer OR seller)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const deals = await Deal.find({
      $or: [{ buyer: req.user._id }, { seller: req.user._id }]
    }).sort({ createdAt: -1 });
    res.json(deals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/deals — Create a new deal (buyer makes an offer)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { productId, productName, seller, sellerName, qty, unit, listedPrice, offerPrice, message } = req.body;

    const deal = await Deal.create({
      buyer: req.user._id,
      buyerName: req.user.name || req.user.owner,
      seller: seller,
      sellerName: sellerName,
      productId: productId,
      productName: productName,
      qty: qty,
      unit: unit,
      listedPrice: listedPrice,
      offerPrice: offerPrice || listedPrice,
      message: message || '',
      status: 'New',
      history: [{
        who: 'Buyer',
        actor: req.user.name || req.user.owner,
        price: offerPrice || listedPrice,
        text: message || `Interested in ${qty} ${unit} at ₹${offerPrice || listedPrice}/unit.`,
        time: new Date()
      }]
    });

    res.status(201).json(deal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/deals/:id/respond — Accept/Decline/Counter a deal
router.post('/:id/respond', authMiddleware, async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (!deal) return res.status(404).json({ error: 'Deal not found' });

    const { action, price, note } = req.body;
    const isBuyer = String(deal.buyer) === String(req.user._id);
    const who = isBuyer ? 'Buyer' : 'Seller';
    const actor = req.user.name || req.user.owner;

    if (action === 'accept') {
      deal.status = 'Accepted';
      deal.history.push({
        who, actor, price: deal.offerPrice,
        text: `Deal accepted at ₹${deal.offerPrice}/unit. Order confirmed!`,
        time: new Date()
      });
    } else if (action === 'decline' || action === 'cancel') {
      deal.status = action === 'decline' ? 'Declined' : 'Cancelled';
      deal.history.push({
        who, actor,
        text: `Deal ${action === 'decline' ? 'declined' : 'cancelled'}.`,
        time: new Date()
      });
    } else if (action === 'counter' && price) {
      deal.offerPrice = price;
      deal.status = 'Countered';
      deal.history.push({
        who, actor, price,
        text: note || `Counter offer: ₹${price}/unit`,
        time: new Date()
      });
    }

    await deal.save();
    res.json(deal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;