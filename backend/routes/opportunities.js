const router = require('express').Router();
const Opportunity = require('../models/Opportunity');
const authMiddleware = require('../middleware/auth');

// GET /api/opportunities (Public browse)
router.get('/', async (req, res) => {
  try {
    const { kind, city, q } = req.query;
    const filter = {};
    if (kind) filter.kind = kind;
    if (city) filter.city = city;
    if (q) filter.$text = { $search: q };
    
    const list = await Opportunity.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/opportunities (Create - Auth required)
router.post('/', authMiddleware, async (req, res) => {
  try {
      const opp = await Opportunity.create({
      ...req.body,
      video: req.body.video || '',
      mediaType: req.body.mediaType || '',
      pdf: req.body.pdf || '',
      pdfName: req.body.pdfName || '',
      owner: req.user._id,
      ownerName: req.user.name || req.user.owner,
      ownerEmail: req.user.email
    });
    res.status(201).json(opp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/opportunities/:id (Edit - Owner only)
// PUT /api/opportunities/:id (Edit - Owner only)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ error: 'Opportunity not found' });
    if (String(opp.owner) !== String(req.user._id)) return res.status(403).json({ error: 'Not your post' });

    Object.assign(opp, req.body, {                              // 👈 CHANGED LINE 45
      video: req.body.video !== undefined ? req.body.video : opp.video,
      mediaType: req.body.mediaType !== undefined ? req.body.mediaType : opp.mediaType,
      pdf: req.body.pdf !== undefined ? req.body.pdf : opp.pdf,
      pdfName: req.body.pdfName !== undefined ? req.body.pdfName : opp.pdfName
    });
    await opp.sav// PUT /api/opportunities/:id (Edit - Owner only)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ error: 'Opportunity not found' });
    if (String(opp.owner) !== String(req.user._id)) return res.status(403).json({ error: 'Not your post' });

    Object.assign(opp, req.body, {                              // 👈 CHANGED LINE 45
      video: req.body.video !== undefined ? req.body.video : opp.video,
      mediaType: req.body.mediaType !== undefined ? req.body.mediaType : opp.mediaType,
      pdf: req.body.pdf !== undefined ? req.body.pdf : opp.pdf,
      pdfName: req.body.pdfName !== undefined ? req.body.pdfName : opp.pdfName
    });
    await opp.save();
    res.json(opp);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});e();
    res.json(opp);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/opportunities/:id/status (Toggle Open/Closed)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ error: 'Opportunity not found' });
    if (String(opp.owner) !== String(req.user._id)) return res.status(403).json({ error: 'Not your post' });
    
    opp.status = opp.status === 'Closed' ? 'Open' : 'Closed';
    await opp.save();
    res.json({ _id: opp._id, status: opp.status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/opportunities/:id (Owner only)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const opp = await Opportunity.findById(req.params.id);
    if (!opp) return res.status(404).json({ error: 'Opportunity not found' });
    if (String(opp.owner) !== String(req.user._id)) return res.status(403).json({ error: 'Not your post' });
    
    await opp.deleteOne();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;