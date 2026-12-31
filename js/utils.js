/* Pure helpers — no DOM, no globals mutated. */
(function (root) {
  'use strict';

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function money(n) {
    return '₹' + Number(n || 0).toLocaleString('en-IN');
  }

  function singular(unit) {
    return String(unit || '').replace(/s$/, '').toLowerCase();
  }

  function initials(name) {
    return String(name || 'DB').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }

  function maskPhone(p) {
    const s = String(p || '').replace(/\D/g, '');
    if (s.length < 6) return '••••••';
    return s.slice(0, 2) + '•••••' + s.slice(-3);
  }

  function maskEmail(e) {
    const s = String(e || '');
    const at = s.indexOf('@');
    if (at < 1) return '•••';
    return s[0] + '•••••' + s.slice(at);
  }

  function validateListing(data) {
    const errs = [];
    if (!data.name || !data.name.trim()) errs.push('Product name is required.');
    if (!data.category) errs.push('Category is required.');
    if (!(Number(data.qty) > 0)) errs.push('Quantity must be greater than 0.');
    if (!(Number(data.price) > 0)) errs.push('Price must be greater than 0.');
    if (!data.city || !data.city.trim()) errs.push('City is required.');
    return errs;
  }

  function validateInquiry(data, product) {
    const errs = [];
    if (!(Number(data.qty) > 0)) errs.push('Quantity must be greater than 0.');
    if (product && product.moq && Number(data.qty) < Number(product.moq)) {
      errs.push('Quantity must be at least the minimum order (' + product.moq + ' ' + product.unit + ').');
    }
    if (data.offerPrice !== undefined && data.offerPrice !== '' && !(Number(data.offerPrice) > 0)) {
      errs.push('Offer price must be greater than 0, or leave blank for listed price.');
    }
    return errs;
  }

  function calculateDealTotal(qty, unitPrice) {
    const q = Number(qty || 0);
    const p = Number(unitPrice || 0);
    if (q <= 0 || p <= 0) return 0;
    return Math.round(q * p * 100) / 100;
  }

  function validateApply(data) {
    const errs = [];
    if (!data.name || !data.name.trim()) errs.push('Your name is required.');
    if (!data.business || !data.business.trim()) errs.push('Business name is required.');
    if (!data.city || !data.city.trim()) errs.push('City is required.');
    const phone = String(data.phone || '').replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(phone)) errs.push('Enter a valid 10-digit Indian mobile number.');
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.push('Enter a valid email or leave it blank.');
    return errs;
  }

  function validateOpportunity(data) {
    const errs = [];
    if (!data.title || !data.title.trim()) errs.push('Title is required.');
    if (!data.category) errs.push('Category is required.');
    if (!data.city || !data.city.trim()) errs.push('City is required.');
    if (!data.terms || !data.terms.trim()) errs.push('Commercial terms are required.');
    if (data.kind === 'warehouse' && !(Number(data.space) > 0)) errs.push('Warehouse space (sq ft) is required.');
    return errs;
  }

  function filterProducts(list, opts) {
    const q = String(opts.q || '').toLowerCase().trim();
    const loc = opts.city || '';
    const cat = opts.category || 'All';
    const type = opts.type || '';
    const verifiedOnly = !!opts.verified;
    const min = Number(opts.minPrice || 0);
    const max = (opts.maxPrice === '' || opts.maxPrice === null || opts.maxPrice === undefined || Number(opts.maxPrice) <= 0)
      ? Infinity
      : Number(opts.maxPrice);
    return list.filter(function (p) {
      if (cat !== 'All' && p.category !== cat) return false;
      if (loc && p.city !== loc) return false;
      if (type && p.type !== type) return false;
      if (verifiedOnly && !p.verified) return false;
      if (Number(p.price) < min || Number(p.price) > max) return false;
      if (q && (p.name + ' ' + p.seller + ' ' + p.city + ' ' + p.category).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function sortProducts(list, how) {
    const arr = list.slice();
    if (how === 'low') arr.sort((a, b) => a.price - b.price);
    else if (how === 'high') arr.sort((a, b) => b.price - a.price);
    else if (how === 'qty') arr.sort((a, b) => b.qty - a.qty);
    return arr;
  }

  function countNewInquiries(list) {
    return list.filter(i => i.status === 'New' || i.status === 'Countered').length;
  }

  const CATEGORY_IMAGES = {
    All: 'assets/cat-all.jpg',
    Beverages: 'assets/cat-beverages.jpg',
    Food: 'assets/cat-food.jpg',
    Packaging: 'assets/cat-packaging.jpg',
    Delivery: 'assets/cat-delivery.jpg',
    Industrial: 'assets/cat-industrial.jpg',
    Electronics: 'assets/cat-electronics.jpg',
    'Fire Safety': 'assets/cat-firesafety.jpg',
    Apparel: 'assets/cat-apparel.jpg',
    Medical: 'assets/cat-medical.jpg',
    Hardware: 'assets/cat-hardware.jpg'
  };

  function categoryFallbackImage(category) {
    return CATEGORY_IMAGES[category] || CATEGORY_IMAGES.All;
  }

  function validateImageFile(file) {
    if (!file) return 'No file selected.';
    if (!file.type || file.type.indexOf('image/') !== 0) {
      return 'Please select an image file (JPG, PNG, or WEBP).';
    }
    if (file.size > 10 * 1024 * 1024) {
      return 'Image must be smaller than 10 MB.';
    }
    return '';
  }

  function isOpportunityOwner(opp, businessName) {
    if (!opp) return false;
    const me = String(businessName || '').trim().toLowerCase();
    const owner = String(opp.company || '').trim().toLowerCase();
    return !!(me && owner && me === owner);
  }

  function calculateVerification(business, listingsCount) {
    const b = business || {};
    const hasIdentity = !!(String(b.name || '').trim() && String(b.city || '').trim());
    const phoneDigits = String(b.phone || '').replace(/\D/g, '');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(b.email || '').trim());
    const emailVerified = b.emailVerified !== false;
    const hasContact = /^[6-9]\d{9}$/.test(phoneDigits) && emailOk && emailVerified;
    const hasGst = String(b.gst || '').trim().length >= 8;
    const hasPlanOrStock = !!(b.plan || Number(listingsCount || 0) > 0);

    const steps = [
      { id: 'identity', label: 'Business name & city added', done: hasIdentity },
      { id: 'contact', label: 'Email verified & mobile added', done: hasContact },
      { id: 'gst', label: 'GST / Business ID added', done: hasGst },
      { id: 'activity', label: 'Verified Buyer plan or stock listed', done: hasPlanOrStock }
    ];
    const completed = steps.filter(s => s.done).length;
    return {
      percent: Math.round((completed / steps.length) * 100),
      completed: completed,
      total: steps.length,
      isFullyVerified: completed === steps.length,
      steps: steps
    };
  }

  function generateVerificationCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  function validateAuth(data, mode) {
    const errs = [];
    if (mode === 'signup') {
      if (!data.fullName || !data.fullName.trim()) errs.push('Your name is required.');
      if (!data.businessName || !data.businessName.trim()) errs.push('Business name is required.');
      if (!data.city || !data.city.trim()) errs.push('City is required.');
      if (!data.contact || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact.trim())) {
        errs.push('Enter a valid email address for verification.');
      }
    } else if (!data.contact || !data.contact.trim()) {
      errs.push('Enter your mobile number or email.');
    }
if (!data.password || String(data.password).trim().length < 8) {
  errs.push('Password must be at least 8 characters.');
} else {
  const pw = data.password;
  const hasLower = /[a-z]/.test(pw);
  const hasUpper = /[A-Z]/.test(pw);
  const hasDigit = /[0-9]/.test(pw);
  const hasSpecial = /[^a-zA-Z0-9]/.test(pw);
  if (!hasLower || !hasUpper || !hasDigit || !hasSpecial) {
    errs.push('Password needs uppercase, lowercase, number and special character.');
  }
}
    return errs;
  }

  function pdfSafeText(s) {
    return String(s || '')
      .replace(/₹/g, 'Rs. ')
      .replace(/[–—]/g, '-')
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)')
      .trim();
  }

  function wrapPdfLines(text, maxLen) {
    const words = pdfSafeText(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    words.forEach(function (w) {
      if (!current) {
        current = w;
      } else if ((current + ' ' + w).length <= maxLen) {
        current += ' ' + w;
      } else {
        lines.push(current);
        current = w;
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : ['-'];
  }

  function buildFranchiseBrochurePdf(opp) {
    const o = opp || {};
    const investStr = o.investMax > 0
      ? ('Rs. ' + o.investMin + ' - ' + o.investMax + ' Lakhs')
      : (o.space ? (Number(o.space).toLocaleString('en-IN') + ' sq ft space') : 'On request');

    const stream = [];
    // Emerald top banner
    stream.push('0.086 0.451 0.302 rg 0 720 612 122 re f');
    stream.push('BT /F2 20 Tf 1 1 1 rg 48 795 Td (' + pdfSafeText(o.title || 'Franchise Brochure') + ') Tj ET');
    stream.push('BT /F1 11 Tf 0.85 0.95 0.90 rg 48 772 Td (Company: ' + pdfSafeText(o.company || 'Brand Partner') + '   |   SignUpAlpha Network Brochure) Tj ET');
    stream.push('BT /F1 10 Tf 0.85 0.95 0.90 rg 48 752 Td (Franchise ID: ' + pdfSafeText(o.id || 'FRANCHISE') + '   |   Status: ' + pdfSafeText(o.status || 'Open') + ') Tj ET');

    // Summary card box
    stream.push('0.957 0.973 0.965 rg 48 560 516 135 re f');
    stream.push('0.820 0.878 0.843 RG 1 w 48 560 516 135 re S');
    stream.push('BT /F2 13 Tf 0.055 0.290 0.200 rg 64 672 Td (KEY FRANCHISE DETAILS) Tj ET');

    const rows = [
      ['Brand / Company:', o.company || '-'],
      ['Category:', o.category || 'Food & Beverage'],
      ['Primary City:', o.city || 'Pan-India'],
      ['Target Territory:', o.area || o.city || 'Multiple Locations'],
      ['Estimated Investment:', investStr],
      ['Commercial Terms:', o.terms || 'Standard franchise terms']
    ];
    let y = 650;
    rows.forEach(function (pair) {
      stream.push('BT /F2 10 Tf 0.30 0.37 0.33 rg 64 ' + y + ' Td (' + pdfSafeText(pair[0]) + ') Tj ET');
      stream.push('BT /F1 10 Tf 0.06 0.11 0.09 rg 200 ' + y + ' Td (' + pdfSafeText(pair[1]) + ') Tj ET');
      y -= 16;
    });

    // Overview section
    y = 526;
    stream.push('BT /F2 13 Tf 0.055 0.290 0.200 rg 48 ' + y + ' Td (BRAND & OPPORTUNITY OVERVIEW) Tj ET');
    y -= 20;
    wrapPdfLines(o.description || 'Turnkey franchise partnership with brand onboarding and operational support.', 84).forEach(function (line) {
      stream.push('BT /F1 10.5 Tf 0.15 0.20 0.18 rg 48 ' + y + ' Td (' + line + ') Tj ET');
      y -= 15;
    });

    // Support & Next Steps section
    y -= 16;
    stream.push('BT /F2 13 Tf 0.055 0.290 0.200 rg 48 ' + y + ' Td (PARTNER SUPPORT & ONBOARDING) Tj ET');
    y -= 20;
    [
      '1. Location & site feasibility assessment with brand onboarding team.',
      '2. Store layout design, equipment checklist, and launch marketing guidance.',
      '3. Staff training, standard operating procedures (SOPs), and centralized supply.',
      '4. Click "I\'m Interested" in SignUpAlpha Network to connect directly with the brand.'
    ].forEach(function (line) {
      stream.push('BT /F1 10.5 Tf 0.15 0.20 0.18 rg 48 ' + y + ' Td (' + pdfSafeText(line) + ') Tj ET');
      y -= 16;
    });

    // Footer divider
    stream.push('0.88 0.91 0.89 RG 1 w 48 74 m 564 74 l S');
    stream.push('BT /F1 9 Tf 0.42 0.48 0.44 rg 48 56 Td (Generated by SignUpAlpha Network - Franchise & Distribution Marketplace) Tj ET');

    const contentStr = stream.join('\n') + '\n';
    const objects = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
      '6 0 obj\n<< /Length ' + contentStr.length + ' >>\nstream\n' + contentStr + 'endstream\nendobj\n'
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach(function (obj) {
      offsets.push(pdf.length);
      pdf += obj;
    });

    const xrefStart = pdf.length;
    pdf += 'xref\n0 ' + (objects.length + 1) + '\n';
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i < offsets.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefStart + '\n%%EOF\n';

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) {
      bytes[i] = pdf.charCodeAt(i) & 0xff;
    }
    return bytes;
  }

  root.SU = {
    escapeHtml, money, singular, initials,
    maskPhone, maskEmail,
    validateListing, validateInquiry, calculateDealTotal, validateApply, validateOpportunity,
    filterProducts, sortProducts, countNewInquiries,
    categoryFallbackImage, validateImageFile, isOpportunityOwner,
    calculateVerification, validateAuth, generateVerificationCode,
    buildFranchiseBrochurePdf
  };
})(typeof window !== 'undefined' ? window : globalThis);