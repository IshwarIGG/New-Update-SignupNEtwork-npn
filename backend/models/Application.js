const mongoose = require('mongoose');
const appSchema = new mongoose.Schema({
  opportunity: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  applicantName: { type: String, required: true },
  applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  businessName: { type: String, default: '' },
  role: { type: String, default: '' },
  city: { type: String, default: '' },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, default: '' },
  status: {
    type: String,
    enum: ['New', 'Shortlisted', 'Accepted', 'Rejected'],
    default: 'New'
  }
}, { timestamps: true });

module.exports = mongoose.model('Application', appSchema);