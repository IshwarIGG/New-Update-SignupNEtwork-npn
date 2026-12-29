const mongoose = require('mongoose');

const oppSchema = new mongoose.Schema({
  kind:        { type: String, enum: ['franchise', 'distributor', 'warehouse'], required: true },
  title:       { type: String, required: true, trim: true },
  category:    { type: String, required: true },
  city:        { type: String, required: true },
  area:        { type: String, default: '' },
  investMin:   { type: Number, default: 0 },
  investMax:   { type: Number, default: 0 },
  space:       { type: Number, default: 0 },
  terms:       { type: String, default: '' },
  description: { type: String, default: '' },
  image:       { type: String, default: '' },
   video:       { type: String, default: '' },        // 👈 NEW
  mediaType:   { type: String, enum: ['image','video',''], default: '' },
   pdf:         { type: String, default: '' },          // 👈 NEW: base64 data URL
  pdfName:     { type: String, default: '' },          // 👈 NEW: original file name
  status:      { type: String, enum: ['Open', 'Closed'], default: 'Open' },
  owner:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ownerName:   { type: String, required: true },
  ownerEmail:  { type: String, default: '', lowercase: true },
  applicants:  { type: Number, default: 0 }
}, { timestamps: true });

// Add text index for search
oppSchema.index({ title: 'text', ownerName: 'text', city: 'text', category: 'text' });

module.exports = mongoose.model('Opportunity', oppSchema);