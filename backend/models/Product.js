const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  category:    { type: String, required: true },
  seller:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sellerName:  { type: String, required: true },
  sellerEmail: { type: String, default: '', lowercase: true },   // 👈 NEW FIELD
  sellerId:    { type: String, default: '' },
  phone:       { type: String, default: '' },
  type:        { type: String, enum: ['Manufacturer', 'Distributor', 'Warehouse'], default: 'Distributor' },
  city:        { type: String, required: true },
  qty:         { type: Number, required: true, min: 1 },
  unit:        { type: String, required: true },
  price:       { type: Number, required: true, min: 0.01 },
  moq:         { type: Number, default: 1, min: 1 },
  image:       { type: String, default: '' },
  verified:    { type: Boolean, default: false },
  gst:         { type: Boolean, default: true },
  assure:      { type: Boolean, default: false },
  rating:      { type: String, default: 'New' },
  years:       { type: String, default: 'Active seller' },
  response:    { type: String, default: '90%' },
  dispatch:    { type: String, default: '1–2 days' },
  description: { type: String, default: '' },
  status:      { type: String, enum: ['Published', 'Paused'], default: 'Published' },
  isCustom:    { type: Boolean, default: true }
}, { timestamps: true });

productSchema.index({ name: 'text', sellerName: 'text', sellerEmail: 'text', city: 'text', category: 'text' });
module.exports = mongoose.model('Product', productSchema);