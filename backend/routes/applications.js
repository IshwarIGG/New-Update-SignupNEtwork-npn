const router = require('express').Router();
const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');
const authMiddleware = require('../middleware/auth');

// POST: Submit a new application (Public or Auth)
router.post('/', async (req, res) => {
  try {
    const { opportunity, applicantName, businessName, role, city, phone, email, message, applicantId } = req.body;
    
    // Validate required fields
       if (!opportunity || !applicantName || !phone) {   // 👈 email no longer required
      return res.status(400).json({ error: 'Missing required fields' });
    }
    // Only set applicantId if it's a valid 24-char ObjectId (avoids CastError)
    const safeApplicantId = /^[0-9a-f]{24}$/i.test(String(applicantId || '')) ? applicantId : null;
    const app = await Application.create({
      opportunity,
      applicantName,
      businessName: businessName || '',
      role: role || '',
      city: city || '',
      phone,
      email: email || '',          // 👈 allow empty
      message: message || '',
      applicantId: safeApplicantId // 👈 guarded
    });
    
    // Increment the applicant count on the Opportunity (only if real ObjectId)
    const isRealOpp = /^[0-9a-f]{24}$/i.test(String(opportunity));
    if (isRealOpp) {
      await Opportunity.findByIdAndUpdate(opportunity, { $inc: { applicants: 1 } });
    }
    
    res.status(201).json(app);
  } catch (err) {
    console.error('❌ Application creation error:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET: Get all applications for the logged-in user's opportunities
// GET: Get all applications for the logged-in user's opportunities
router.get('/my-posts', authMiddleware, async (req, res) => {
  try {
    // Find all opportunities owned by this user (by ObjectId OR by company name)
   const myOpps = await Opportunity.find({
  $or: [
    { owner: req.user._id },
    { ownerName: req.user.name || req.user.owner || req.user.businessName }  // 👈 was 'company'
  ]
  });
    
    console.log('🔍 Found', myOpps.length, 'opportunities for user', req.user._id);
    
    const oppObjectIds = myOpps.map(o => o._id);
    const oppStringIds = myOpps.map(o => o.id || String(o._id));
    
    // Find applications matching either format
    const apps = await Application.find({
      $or: [
        { opportunity: { $in: oppObjectIds } },
        { opportunity: { $in: oppStringIds } }
      ]
    }).sort({ createdAt: -1 });
    
    console.log('📥 Found', apps.length, 'applications for user', req.user._id);
    res.json(apps);
  } catch (err) {
    console.error('❌ Load applicants error:', err);
    res.status(500).json({ error: err.message });
  }
});
// GET: Get all applications submitted BY the logged-in user
router.get('/mine', authMiddleware, async (req, res) => {
  try {
    const apps = await Application.find({ applicantId: req.user._id })
      .sort({ createdAt: -1 });
    console.log('📥 Found', apps.length, 'applications submitted by user', req.user._id);
    res.json(apps);
  } catch (err) {
    console.error('❌ Load my applications error:', err);
    res.status(500).json({ error: err.message });
  }
});

// PATCH: Update application status (Shortlist, Accept, Reject)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status }, 
      { new: true }
    );
    if (!app) return res.status(404).json({ error: 'Application not found' });
    res.json(app);
  } catch (err) {
    console.error('❌ Update status error:', err);
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;