const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  buyer:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  buyerName:    { type: String, required: true },
  seller:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sellerName:   { type: String, required: true },
  productId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  productName:  { type: String, required: true },
  qty:          { type: Number, required: true },
  unit:         { type: String, required: true },
  listedPrice:  { type: Number, required: true },
  offerPrice:   { type: Number, required: true },
  status:       { type: String, enum: ['New', 'Countered', 'Accepted', 'Declined', 'Cancelled'], default: 'New' },
  history:      [{
    who: String,
    actor: String,
    price: Number,
    text: String,
    time: { type: Date, default: Date.now }
  }],
  message:      { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Deal', dealSchema);