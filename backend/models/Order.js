const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  dealId:       { type: String, required: true },
  buyer:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  buyerName:    { type: String, required: true },
  seller:       { type: mongoose.Schema.Types.ObjectId, ref: 'User' },  // 👈 Removed 'required: true'
  sellerName:   { type: String, required: true },
  productName:  { type: String, required: true },
  productId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  qty:          { type: Number, required: true },
  unit:         { type: String, required: true },
  pricePerUnit: { type: Number, required: true },
  total:        { type: Number, required: true },
  status:       { type: String, enum: ['Confirmed', 'Dispatched', 'Delivered', 'Cancelled'], default: 'Confirmed' },
  orderDate:    { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);