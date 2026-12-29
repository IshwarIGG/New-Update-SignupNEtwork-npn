require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const products = await Product.find({});
  let n = 0;
  for (const p of products) {
    if (p.sellerEmail || !p.seller) continue;
    const u = await User.findById(p.seller);
    if (u) { p.sellerEmail = u.email; await p.save(); n++; console.log('✔', p.name, '→', u.email); }
  }
  console.log('Done. Updated', n, 'products.');
  process.exit(0);
})();