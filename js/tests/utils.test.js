const test = require('node:test');
const assert = require('node:assert/strict');
require('../utils.js');

const SU = globalThis.SU;

test('money and singular helpers format values cleanly', () => {
  assert.equal(SU.money(1200), '₹1,200');
  assert.equal(SU.singular('Cartons'), 'carton');
  assert.equal(SU.initials('Demo Business'), 'DB');
});

test('validateInquiry checks MOQ and optional offer price', () => {
  const product = { moq: 50, unit: 'Units' };
  assert.equal(SU.validateInquiry({ qty: 20, offerPrice: '' }, product).length, 1);
  assert.equal(SU.validateInquiry({ qty: 50, offerPrice: '0' }, product).length, 1);
  assert.deepEqual(SU.validateInquiry({ qty: 100, offerPrice: '14' }, product), []);
});

test('calculateDealTotal computes exact deal total', () => {
  assert.equal(SU.calculateDealTotal(100, 14.5), 1450);
  assert.equal(SU.calculateDealTotal(0, 50), 0);
});

test('filterProducts handles category, verified, and unbounded maxPrice', () => {
  const items = [
    { id: 1, name: 'Plastic Pallets', seller: 'Demo', city: 'Nagpur', category: 'Packaging', type: 'Warehouse', verified: true, price: 1500, qty: 40 },
    { id: 2, name: 'Rice', seller: 'Shree', city: 'Nashik', category: 'Food', type: 'Distributor', verified: false, price: 48, qty: 200 }
  ];
  assert.equal(SU.filterProducts(items, { maxPrice: Infinity }).length, 2);
  assert.equal(SU.filterProducts(items, { verified: true }).length, 1);
  assert.equal(SU.filterProducts(items, { category: 'Food', q: 'rice' }).length, 1);
});

test('countNewInquiries counts both New and Countered deals', () => {
  const deals = [{ status: 'New' }, { status: 'Countered' }, { status: 'Accepted' }];
  assert.equal(SU.countNewInquiries(deals), 2);
});

test('categoryFallbackImage returns real category images for expanded categories', () => {
  assert.equal(SU.categoryFallbackImage('Delivery'), 'assets/cat-delivery.jpg');
  assert.equal(SU.categoryFallbackImage('Electronics'), 'assets/cat-electronics.jpg');
  assert.equal(SU.categoryFallbackImage('Fire Safety'), 'assets/cat-firesafety.jpg');
  assert.equal(SU.categoryFallbackImage('Unknown'), 'assets/cat-all.jpg');
});

test('validateImageFile checks file presence, image MIME type, and 10 MB limit', () => {
  assert.notEqual(SU.validateImageFile(null), '');
  assert.notEqual(SU.validateImageFile({ type: 'application/pdf', size: 1024 }), '');
  assert.notEqual(SU.validateImageFile({ type: 'image/jpeg', size: 11 * 1024 * 1024 }), '');
  assert.equal(SU.validateImageFile({ type: 'image/png', size: 512000 }), '');
});

test('calculateVerification computes progress across all 4 steps including emailVerified', () => {
  const half = SU.calculateVerification({ name: 'Patel Mart', city: 'Nagpur', phone: '9823011223', email: 'a@b.in', emailVerified: true, gst: '', plan: '' }, 0);
  assert.equal(half.percent, 50);
  assert.equal(half.isFullyVerified, false);

  const unverifiedEmail = SU.calculateVerification({ name: 'Patel Mart', city: 'Nagpur', phone: '9823011223', email: 'a@b.in', emailVerified: false, gst: '', plan: '' }, 0);
  assert.equal(unverifiedEmail.percent, 25);

  const full = SU.calculateVerification({ name: 'Patel Mart', city: 'Nagpur', phone: '9823011223', email: 'a@b.in', emailVerified: true, gst: '27AABCU9603R1ZM', plan: 'Gold Crown' }, 0);
  assert.equal(full.percent, 100);
  assert.equal(full.isFullyVerified, true);
});

test('validateAuth and generateVerificationCode enforce email on signup and 6-digit codes', () => {
  assert.equal(SU.validateAuth({ contact: '', password: '12' }, 'login').length, 2);
  assert.deepEqual(SU.validateAuth({ contact: 'sales@iwordtech.in', password: 'demo' }, 'login'), []);
  assert.equal(SU.validateAuth({ fullName: '', businessName: '', city: '', contact: 'not-an-email', password: 'demo' }, 'signup').length, 4);
  const code = SU.generateVerificationCode();
  assert.match(code, /^\d{6}$/);
});

test('isOpportunityOwner allows edits only for matching business owner', () => {
  const mine = { id: 'OPP-IWORD-01', company: 'IWord tech' };
  const other = { id: 'OPP-FR-01', company: 'Frullato India Pvt. Ltd.' };
  assert.equal(SU.isOpportunityOwner(mine, 'IWord tech'), true);
  assert.equal(SU.isOpportunityOwner(mine, ' iword tech '), true);
  assert.equal(SU.isOpportunityOwner(other, 'IWord tech'), false);
  assert.equal(SU.isOpportunityOwner(mine, 'Other Company'), false);
  assert.equal(SU.isOpportunityOwner(null, 'IWord tech'), false);
  assert.equal(SU.isOpportunityOwner(mine, ''), false);
});

test('buildFranchiseBrochurePdf produces valid PDF-1.4 bytes with accurate xref offsets', () => {
  const bytes = SU.buildFranchiseBrochurePdf({
    id: 'OPP-FR-01',
    title: 'Frullato Thick Shakes & Café Franchise',
    company: 'Frullato India Pvt. Ltd.',
    category: 'Beverages',
    city: 'Nagpur',
    area: 'Pan-India',
    investMin: 8,
    investMax: 14,
    terms: 'Royalty 6% · High-margin thick shakes',
    description: 'Popular thick-shake & melting brownie café format originating in Nagpur.',
    status: 'Open'
  });
  const text = Buffer.from(bytes).toString('latin1');
  assert.ok(text.startsWith('%PDF-1.4\n'));
  assert.ok(text.endsWith('%%EOF\n'));
  assert.ok(text.includes('Frullato India Pvt. Ltd.'));
  assert.ok(text.includes('Rs. 8 - 14 Lakhs'));
  const m = text.match(/startxref\n(\d+)\n%%EOF/);
  assert.ok(m, 'startxref should exist');
  const xrefPos = Number(m[1]);
  assert.equal(text.slice(xrefPos, xrefPos + 4), 'xref');
});
