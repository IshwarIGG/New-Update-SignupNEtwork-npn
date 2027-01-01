(function () {
  'use strict';
  const SU = window.SU;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));


  function safeSetText(id, val) {
    const el = $(id);
    if (el) el.textContent = val;
  }

  function safeSetHidden(id, hidden) {
    const el = $(id);
    if (el) el.hidden = hidden;
  }

  function findProductById(rawId) {
    const s = String(rawId || '');
    return state.products.find(x => String(x.id) === s);
  }

  function isObjectId(id) {
    return /^[0-9a-f]{24}$/i.test(String(id || ''));
  }

  function fmtDealTime(t) {
    const s = String(t || '');
    if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
      const d = new Date(s);
      if (!isNaN(d)) return d.toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
    return s;
  }

  function fmtWhen(v) {
    if (!v) return '—';
    const d = new Date(v);
    if (isNaN(d)) return String(v);
    const now = new Date();
    const time = d.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
    if (d.toDateString() === now.toDateString()) return 'Today, ' + time;
    const yest = new Date(now.getTime() - 86400000);
    if (d.toDateString() === yest.toDateString()) return 'Yesterday, ' + time;
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function shortDealId(id) {
    return isObjectId(id) ? '#' + String(id).slice(-6).toUpperCase() : id;
  }

  /* ================= SEED DATA ================= */
  const CATEGORY_NAMES = {
    All: 'All Categories',
    Beverages: 'Beverages',
    Food: 'Food & Grocery',
    Packaging: 'Packaging & Boxes',
    Delivery: 'Delivery & Logistics',
    Industrial: 'Industrial & Safety',
    Electronics: 'Electrical & LED',
    'Fire Safety': 'Fire Safety',
    Apparel: 'Apparel & Textiles',
    Medical: 'Medical & Hygiene',
    Hardware: 'Hardware & Tools'
  };
  const WELCOME_CATEGORIES = [{
      key: 'Electronics',
      title: 'Electrical & Appliances',
      sub: 'LED panels, fans, stabilizers',
      image: 'assets/cat-electronics.jpg'
    },
    {
      key: 'Fire Safety',
      title: 'Fire Safety Supplies',
      sub: 'Extinguishers, smoke alarms',
      image: 'assets/cat-firesafety.jpg'
    },
    {
      key: 'Beverages',
      title: 'Beverages & Bottling',
      sub: 'PET bottles, drinking water',
      image: 'assets/cat-beverages.jpg'
    },
    {
      key: 'Food',
      title: 'Food & Grocery',
      sub: 'Basmati rice, bulk staples',
      image: 'assets/cat-food.jpg'
    },
    {
      key: 'Packaging',
      title: 'Packaging & Boxes',
      sub: '5-ply cartons, stretch wrap',
      image: 'assets/cat-packaging.jpg'
    },
    {
      key: 'Delivery',
      title: 'Delivery & Logistics',
      sub: 'Thermal courier bags',
      image: 'assets/cat-delivery.jpg'
    },
    {
      key: 'Industrial',
      title: 'Industrial & Safety',
      sub: 'Grip gloves, PPE',
      image: 'assets/cat-industrial.jpg'
    },
    {
      key: 'Apparel',
      title: 'Apparel & Textiles',
      sub: '180 GSM cotton tees',
      image: 'assets/cat-apparel.jpg'
    },
    {
      key: 'Medical',
      title: 'Medical & Hygiene',
      sub: 'Nitrile gloves, masks',
      image: 'assets/cat-medical.jpg'
    },
    {
      key: 'Hardware',
      title: 'Hardware & Tools',
      sub: 'SS fasteners, brass valves',
      image: 'assets/cat-hardware.jpg'
    },
    {
      key: 'Franchise',
      title: 'Food & Cafe Franchises',
      sub: 'Frullato, KFC, Dominos & more',
      image: 'assets/franchises/frullato.webp'
    },
    {
      key: 'Warehouse',
      title: 'Warehouse & Distribution',
      sub: 'Bulk storage & partner hubs',
      image: 'assets/cat-all.jpg'
    }
  ];

  const state = {
    auth: {
      loggedIn: false
    },
    business: {
      owner: 'IWord tech',
      name: 'IWord tech',
      type: 'Both',
      city: 'Nagpur',
      state: 'Maharashtra',
      phone: '9823011223',
      email: 'sales@iwordtech.in',
      emailVerified: true,
      gst: '',
      plan: '',
      description: 'Wholesale supplier of commercial electrical appliances.'
    },
    products: [{
        id: 101,
        name: '18W Commercial LED Panel Lights & Copper Wire',
        category: 'Electronics',
        seller: 'IWord tech',
        phone: '+91 98230 11223',
        type: 'Distributor',
        city: 'Nagpur',
        qty: 1800,
        unit: 'Units',
        price: 185,
        moq: 25,
        image: 'assets/cat-electronics.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.9',
        years: '6 yrs',
        response: '96%',
        dispatch: 'Within 24 hrs',
        description: 'BIS-certified recessed LED panels with copper wiring.'
      },
      {
        id: 102,
        name: '5 kVA Automatic Voltage Stabilizer (Copper Wound)',
        category: 'Electronics',
        seller: 'IWord tech',
        phone: '+91 98230 11223',
        type: 'Distributor',
        city: 'Nagpur',
        qty: 140,
        unit: 'Units',
        price: 4250,
        moq: 5,
        image: 'assets/cat-electronics.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.9',
        years: '6 yrs',
        response: '96%',
        dispatch: '1-2 days',
        description: 'Digital voltage stabilizer for commercial AC units.'
      },
      {
        id: 103,
        name: 'Smart 8-Way MCB Distribution Board & Surge Guard',
        category: 'Electronics',
        seller: 'IWord tech',
        phone: '+91 98230 11223',
        type: 'Distributor',
        city: 'Nagpur',
        qty: 420,
        unit: 'Units',
        price: 1180,
        moq: 10,
        image: 'assets/cat-electronics.jpg',
        verified: true,
        gst: true,
        assure: false,
        rating: '4.9',
        years: '6 yrs',
        response: '96%',
        dispatch: 'Same day',
        description: 'Double-door metal enclosure MCB box.'
      },
      {
        id: 104,
        name: '3500W Commercial Stainless Induction Cooktop',
        category: 'Electronics',
        seller: 'IWord tech',
        phone: '+91 98230 11223',
        type: 'Distributor',
        city: 'Nagpur',
        qty: 95,
        unit: 'Units',
        price: 3650,
        moq: 5,
        image: 'assets/cat-electronics.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.9',
        years: '6 yrs',
        response: '96%',
        dispatch: '1-2 days',
        description: 'Heavy-duty commercial induction stove.'
      },
      {
        id: 11,
        name: 'ABC Dry Powder Fire Extinguisher (6 Kg, ISI Marked)',
        category: 'Fire Safety',
        seller: 'AgniShield Fire Systems',
        phone: '+91 98225 78110',
        type: 'Manufacturer',
        city: 'Nagpur',
        qty: 900,
        unit: 'Units',
        price: 1150,
        moq: 10,
        image: 'assets/cat-firesafety.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.9',
        years: '12 yrs',
        response: '97%',
        dispatch: 'Same day',
        description: 'IS:15683 certified ABC fire extinguisher.'
      },
      {
        id: 12,
        name: 'CO2 Fire Extinguisher (4.5 Kg) for Electrical Rooms',
        category: 'Fire Safety',
        seller: 'SafeZone Fire Tech',
        phone: '+91 98509 44218',
        type: 'Distributor',
        city: 'Pune',
        qty: 350,
        unit: 'Units',
        price: 3450,
        moq: 4,
        image: 'assets/cat-firesafety.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.8',
        years: '9 yrs',
        response: '94%',
        dispatch: 'Within 24 hrs',
        description: 'Residue-free CO2 extinguisher for server rooms.'
      },
      {
        id: 13,
        name: 'Photoelectric Smoke & Heat Detector Alarm (Pack of 10)',
        category: 'Fire Safety',
        seller: 'AlertGuard Safety',
        phone: '+91 98207 51904',
        type: 'Manufacturer',
        city: 'Mumbai',
        qty: 600,
        unit: 'Packs',
        price: 2800,
        moq: 5,
        image: 'assets/cat-firesafety.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.8',
        years: '8 yrs',
        response: '95%',
        dispatch: '1-2 days',
        description: '85dB wireless-linked smoke & heat sensors.'
      },
      {
        id: 14,
        name: 'Fire-Retardant Illuminated Exit Sign & Hydrant Valve',
        category: 'Fire Safety',
        seller: 'AgniShield Fire Systems',
        phone: '+91 98225 78110',
        type: 'Manufacturer',
        city: 'Nagpur',
        qty: 480,
        unit: 'Units',
        price: 890,
        moq: 10,
        image: 'assets/cat-firesafety.jpg',
        verified: true,
        gst: true,
        assure: false,
        rating: '4.9',
        years: '12 yrs',
        response: '97%',
        dispatch: 'Within 24 hrs',
        description: 'LED battery-backup emergency exit board.'
      },
      {
        id: 1,
        name: 'Virgin PET Beverage Bottles - 500ml',
        category: 'Beverages',
        seller: 'Apex Pack Polymers',
        phone: '+91 98221 44019',
        type: 'Manufacturer',
        city: 'Nagpur',
        qty: 12000,
        unit: 'Pieces',
        price: 14,
        moq: 250,
        image: 'assets/cat-beverages.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.8',
        years: '7 yrs',
        response: '94%',
        dispatch: 'Within 24 hrs',
        description: 'Food-grade virgin PET bottles with caps.'
      },
      {
        id: 2,
        name: 'Premium Long-Grain Basmati Rice (25 Kg Sack)',
        category: 'Food',
        seller: 'Shree Annapurna Traders',
        phone: '+91 97654 22108',
        type: 'Distributor',
        city: 'Nashik',
        qty: 2400,
        unit: 'Kg',
        price: 68,
        moq: 100,
        image: 'assets/cat-food.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.7',
        years: '11 yrs',
        response: '91%',
        dispatch: '1-2 days',
        description: 'Aged 1121 steam basmati rice in jute sacks.'
      },
      {
        id: 3,
        name: 'Heavy-Duty Stackable Storage Crates (60L)',
        category: 'Packaging',
        seller: 'Prime Plast Logistics',
        phone: '+91 98204 77812',
        type: 'Warehouse',
        city: 'Mumbai',
        qty: 850,
        unit: 'Pieces',
        price: 245,
        moq: 20,
        image: 'assets/prod-crates.jpg',
        verified: true,
        gst: true,
        assure: false,
        rating: '4.6',
        years: '6 yrs',
        response: '89%',
        dispatch: 'Same day',
        description: 'Virgin HDPE ribbed industrial crates.'
      },
      {
        id: 4,
        name: '5-Ply Corrugated Shipping Boxes & Stretch Film',
        category: 'Packaging',
        seller: 'PackWell Supply Co.',
        phone: '+91 98902 55314',
        type: 'Manufacturer',
        city: 'Nagpur',
        qty: 4500,
        unit: 'Boxes',
        price: 26,
        moq: 100,
        image: 'assets/cat-packaging.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.9',
        years: '9 yrs',
        response: '96%',
        dispatch: 'Within 24 hrs',
        description: 'High-compression 5-ply kraft boxes.'
      },
      {
        id: 5,
        name: 'Insulated Food & Parcel Delivery Bags (45L)',
        category: 'Delivery',
        seller: 'SwiftRoute Fleet Gear',
        phone: '+91 99210 64321',
        type: 'Manufacturer',
        city: 'Pune',
        qty: 650,
        unit: 'Pieces',
        price: 420,
        moq: 10,
        image: 'assets/cat-delivery.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.8',
        years: '5 yrs',
        response: '95%',
        dispatch: 'Within 24 hrs',
        description: 'Waterproof thermal courier bags.'
      },
      {
        id: 6,
        name: 'Rubber-Coated Industrial Safety Gloves',
        category: 'Industrial',
        seller: 'SafeHands Industrial Depot',
        phone: '+91 98501 33490',
        type: 'Distributor',
        city: 'Pune',
        qty: 3200,
        unit: 'Pairs',
        price: 38,
        moq: 50,
        image: 'assets/cat-industrial.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.7',
        years: '8 yrs',
        response: '92%',
        dispatch: 'Same day',
        description: 'Cut-resistant nitrile palm grip gloves.'
      },
      {
        id: 8,
        name: '180 GSM Combed Cotton Plain T-Shirts (Bulk)',
        category: 'Apparel',
        seller: 'Tiruppur Looms Wholesale',
        phone: '+91 98422 71045',
        type: 'Manufacturer',
        city: 'Surat',
        qty: 5000,
        unit: 'Pieces',
        price: 135,
        moq: 50,
        image: 'assets/cat-apparel.jpg',
        verified: true,
        gst: true,
        assure: false,
        rating: '4.6',
        years: '12 yrs',
        response: '90%',
        dispatch: '2-3 days',
        description: 'Pre-shrunk bio-washed cotton tees.'
      },
      {
        id: 9,
        name: 'Powder-Free Blue Nitrile Gloves & Sanitizer Pack',
        category: 'Medical',
        seller: 'MedShield Surgicals',
        phone: '+91 98450 91234',
        type: 'Distributor',
        city: 'Bengaluru',
        qty: 1500,
        unit: 'Boxes',
        price: 290,
        moq: 20,
        image: 'assets/cat-medical.jpg',
        verified: true,
        gst: true,
        assure: true,
        rating: '4.9',
        years: '7 yrs',
        response: '97%',
        dispatch: 'Within 24 hrs',
        description: 'Medical glove boxes with sanitizer cans.'
      },
      {
        id: 10,
        name: 'SS304 Hex Fasteners & Brass Valve Assortment',
        category: 'Hardware',
        seller: 'Kisan Hardware & Tools',
        phone: '+91 98112 66402',
        type: 'Distributor',
        city: 'Delhi',
        qty: 2800,
        unit: 'Packs',
        price: 340,
        moq: 15,
        image: 'assets/cat-hardware.jpg',
        verified: false,
        gst: true,
        assure: false,
        rating: '4.5',
        years: '4 yrs',
        response: '86%',
        dispatch: '1-2 days',
        description: 'Stainless steel fasteners and brass valves.'
      }
    ],
    listings: [{
        id: 101,
        name: '18W Commercial LED Panel Lights & Copper Wire',
        seller: 'IWord tech',
        category: 'Electronics',
        city: 'Nagpur',
        qty: 1800,
        unit: 'Units',
        price: 185,
        image: 'assets/cat-electronics.jpg',
        status: 'Published'
      },
      {
        id: 102,
        name: '5 kVA Automatic Voltage Stabilizer (Copper Wound)',
        seller: 'IWord tech',
        category: 'Electronics',
        city: 'Nagpur',
        qty: 140,
        unit: 'Units',
        price: 4250,
        image: 'assets/cat-electronics.jpg',
        status: 'Published'
      },
      {
        id: 103,
        name: 'Smart 8-Way MCB Distribution Board & Surge Guard',
        seller: 'IWord tech',
        category: 'Electronics',
        city: 'Nagpur',
        qty: 420,
        unit: 'Units',
        price: 1180,
        image: 'assets/cat-electronics.jpg',
        status: 'Published'
      },
      {
        id: 104,
        name: '3500W Commercial Stainless Induction Cooktop',
        seller: 'IWord tech',
        category: 'Electronics',
        city: 'Nagpur',
        qty: 95,
        unit: 'Units',
        price: 3650,
        image: 'assets/cat-electronics.jpg',
        status: 'Published'
      }
    ],
    received: [{
        id: 'DEAL-2401',
        direction: 'received',
        productId: 101,
        product: '18W Commercial LED Panel Lights & Copper Wire',
        counterparty: 'Metro Infra Builders',
        qty: 120,
        unit: 'Units',
        listedPrice: 185,
        offerPrice: 172,
        date: 'Today',
        status: 'New',
        history: [{
          who: 'Buyer',
          actor: 'Metro Infra Builders',
          price: 172,
          text: 'Need 120 LED panels for our Nagpur commercial site this week.',
          time: 'Today, 11:20 AM'
        }]
      },
      {
        id: 'DEAL-2398',
        direction: 'received',
        productId: 102,
        product: '5 kVA Automatic Voltage Stabilizer (Copper Wound)',
        counterparty: 'FreshBite Kitchens',
        qty: 8,
        unit: 'Units',
        listedPrice: 4250,
        offerPrice: 4050,
        date: 'Yesterday',
        status: 'Countered',
        history: [{
          who: 'Buyer',
          actor: 'FreshBite Kitchens',
          price: 3900,
          text: 'Buying 8 stabilizers for new cafe outlets.',
          time: 'Yesterday'
        }, {
          who: 'Seller',
          actor: 'IWord tech',
          price: 4050,
          text: 'Best bulk rate is 4,050/unit.',
          time: 'Yesterday'
        }]
      }
    ],
    sent: [{
        id: 'DEAL-2390',
        direction: 'sent',
        productId: 11,
        product: 'ABC Dry Powder Fire Extinguisher (6 Kg, ISI Marked)',
        counterparty: 'AgniShield Fire Systems',
        qty: 30,
        unit: 'Units',
        listedPrice: 1150,
        offerPrice: 1060,
        date: 'Today',
        status: 'Countered',
        history: [{
          who: 'Buyer',
          actor: 'IWord tech',
          price: 1020,
          text: 'Need 30 ISI-marked 6 Kg extinguishers.',
          time: 'Today, 10:15 AM'
        }, {
          who: 'Seller',
          actor: 'AgniShield Fire Systems',
          price: 1060,
          text: 'We can do 1,060/unit with wall brackets.',
          time: 'Today, 10:40 AM'
        }]
      },
      {
        id: 'DEAL-2387',
        direction: 'sent',
        productId: 13,
        product: 'Photoelectric Smoke & Heat Detector Alarm (Pack of 10)',
        counterparty: 'AlertGuard Safety',
        qty: 6,
        unit: 'Packs',
        listedPrice: 2800,
        offerPrice: 2650,
        date: 'Yesterday',
        status: 'New',
        history: [{
          who: 'Buyer',
          actor: 'IWord tech',
          price: 2650,
          text: 'Looking for 6 packs delivered to Nagpur.',
          time: 'Yesterday'
        }]
      }
    ],
    orders: [{
        id: 'NET-10085',
        product: 'CO2 Fire Extinguisher (4.5 Kg) for Electrical Rooms',
        business: 'SafeZone Fire Tech',
        qty: '12 Units',
        total: 41400,
        date: 'Today',
        status: 'Confirmed'
      },
      {
        id: 'NET-10081',
        product: '18W Commercial LED Panel Lights & Copper Wire',
        business: 'Western Retail Hub',
        qty: '200 Units',
        total: 36000,
        date: '29 Nov 2026',
        status: 'Dispatched'
      },
      {
        id: 'NET-10076',
        product: 'Rubber-Coated Industrial Safety Gloves',
        business: 'SafeHands Industrial Depot',
        qty: '100 Pairs',
        total: 3800,
        date: '27 Nov 2026',
        status: 'Delivered'
      }
    ],
    opportunities: [{
        id: 'OPP-IWORD-01',
        kind: 'franchise',
        title: 'IWord Tech Smart Electricals Showroom Franchise',
        company: 'IWord tech',
        category: 'Electronics',
        city: 'Nagpur',
        area: 'Vidarbha & Central India',
        investMin: 6,
        investMax: 12,
        terms: 'Dealer margin 16% - Full showroom support',
        image: 'assets/cat-electronics.jpg',
        description: 'Authorized commercial LED distribution outlet format.',
        status: 'Open',
        applicants: 1
      },
      {
        id: 'OPP-FR-01',
        kind: 'franchise',
        title: 'Frullato Thick Shakes & Cafe Franchise',
        company: 'Frullato India Pvt. Ltd.',
        category: 'Beverages',
        city: 'Nagpur',
        area: 'Pan-India & Tier-1/2 Cities',
        investMin: 8,
        investMax: 14,
        terms: 'Royalty 6% - High-margin thick shakes',
        image: 'assets/franchises/frullato.webp',
        description: 'Popular thick-shake cafe format with turnkey setup.',
        status: 'Open',
        applicants: 4
      },
      {
        id: 'OPP-02',
        kind: 'distributor',
        title: 'Distributor wanted for Fire Extinguishers',
        company: 'AgniShield Fire Systems',
        category: 'Fire Safety',
        city: 'Pune',
        area: 'Pimpri-Chinchwad & Chakan',
        investMin: 3,
        investMax: 6,
        terms: 'Dealer margin 14-18%',
        image: 'assets/cat-firesafety.jpg',
        description: 'Appointing regional stockists for ISI-marked extinguishers.',
        status: 'Open',
        applicants: 1
      },
      {
        id: 'OPP-03',
        kind: 'warehouse',
        title: 'Warehouse partner wanted - Nagpur',
        company: 'Prime Logistics',
        category: 'Delivery',
        city: 'Nagpur',
        area: 'Wardha Road',
        space: 10000,
        investMin: 0,
        investMax: 0,
        terms: 'Rent 22/sq ft/month',
        image: 'assets/cat-all.jpg',
        description: 'Need 10,000 sq ft covered warehouse.',
        status: 'Open',
        applicants: 1
      }
    ],
    applications: [],
    applicants: [{
      id: 'APP-01',
      applicant: 'Rohit Sharma',
      business: 'Sharma Warehousing',
      for: 'Warehouse partner wanted - Nagpur',
      phone: '9822012345',
      email: 'rohit@sharmaware.in',
      message: 'We have 12,000 sq ft on Wardha Road.',
      status: 'New'
    }],
    shortlist: {},
    restockAlerts: {},
    lastRemovedStock: null,
    pendingAuth: null,
    profileEditing: false,
    sentEmails: [],
    filters: {
      q: '',
      city: '',
      category: 'All',
      type: '',
      verified: false,
      minPrice: 0,
      maxPrice: Infinity,
      sort: 'recommended'
    },
    inboxOpen: false,
    activeChatId: 'chat-agni',
    chats: [{
        id: 'chat-agni',
        peer: 'AgniShield Fire Systems',
        city: 'Nagpur',
        productRef: 'ABC Dry Powder Fire Extinguisher (6 Kg, ISI Marked)',
        unread: 1,
        online: 'Online - Replies in ~5 min',
        messages: [{
          from: 'in',
          text: 'Hello! Your request for 30 units is confirmed in stock.',
          time: '10:35 AM'
        }, {
          from: 'out',
          text: 'Great, please include ISI certificates.',
          time: '10:38 AM'
        }, {
          from: 'in',
          text: 'Done! Rate is 1,060/unit + GST.',
          time: '10:40 AM'
        }]
      },
      {
        id: 'chat-metro',
        peer: 'Metro Infra Builders',
        city: 'Nagpur',
        productRef: '18W Commercial LED Panel Lights & Copper Wire',
        unread: 1,
        online: 'Online',
        messages: [{
          from: 'in',
          text: 'Hi, can you supply 120 LED panels at 172/unit by Friday?',
          time: '11:20 AM'
        }]
      },
      {
        id: 'chat-alert',
        peer: 'AlertGuard Safety',
        city: 'Mumbai',
        productRef: 'Photoelectric Smoke & Heat Detector Alarm (Pack of 10)',
        unread: 0,
        online: 'Last seen today at 9:45 AM',
        messages: [{
          from: 'out',
          text: 'Do these smoke alarms support battery + 24V backup?',
          time: 'Yesterday'
        }, {
          from: 'in',
          text: 'Yes! Dual-power with 9V backup and 85dB siren.',
          time: 'Yesterday'
        }]
      }
    ]
  };

  function renderWelcomeFranchiseCards() {
    const grid = $('#wfFranchiseGrid');
    if (!grid) return;

    // Filter by tab
    const list = state.opportunities.filter(function (o) {
      if (wfView === 'all') return true;
      return o.kind === wfView;
    }).slice(0, 8);

    if (!list.length) {
      grid.innerHTML = '<div class="empty-state"><span class="big">🤝</span><h3>No ' + (wfView === 'all' ? 'opportunities' : wfView) + ' posted yet</h3><button class="btn secondary" type="button" data-action="go-page" data-target="opportunities">Browse Opportunities</button></div>';
      return;
    }

    grid.innerHTML = list.map(function (o) {
      const badgeLabel = o.kind === 'franchise' ? 'Franchise' : o.kind === 'distributor' ? 'Distributor' : 'Warehouse';
      const oppImg = o.image || (o.kind === 'franchise' ? 'assets/opp-franchise.jpg' : o.kind === 'distributor' ? 'assets/cat-delivery.jpg' : 'assets/cat-all.jpg');
      const investText = o.investMax > 0 ? '₹' + o.investMin + '-' + o.investMax + ' L' : 'Contact';
      const spaceText = o.space ? o.space + ' sq ft' : 'Flexible';
      const isMine = state.auth.loggedIn && SU.isOpportunityOwner(o, state.business.name);
      const isGuest = !state.auth.loggedIn;
      const media = (o.mediaType === 'video' && o.video) ?
        '<video src="' + SU.escapeHtml(o.video) + '" muted loop playsinline style="width:100%;height:100%;object-fit:cover;" onmouseover="this.play()" onmouseout="this.pause()"></video>' :
        '<img src="' + SU.escapeHtml(oppImg) + '" alt="' + SU.escapeHtml(o.title) + '" loading="lazy">';

      let buttonHtml = '';
      if (isGuest) {
        buttonHtml = '<button class="btn enquiry" type="button" data-action="open-auth" data-mode="login">Login to View Details &amp; Apply</button>';
      } else if (isMine) {
        buttonHtml = '<button class="btn" type="button" data-action="edit-opportunity" data-id="' + o.id + '">Edit Post</button>' +
          '<button class="btn secondary" type="button" data-action="toggle-post" data-id="' + o.id + '">' + (o.status === 'Closed' ? 'Reopen' : 'Close') + '</button>';
      } else {
        buttonHtml = '<button class="btn enquiry" type="button" data-action="view-franchise" data-id="' + o.id + '">View Details &amp; Apply</button>';
      }

      return '<article class="product-card">' +
        '<div class="product-art" data-action="view-franchise" data-id="' + o.id + '">' +
        media +
        '<span class="category-pill">' + badgeLabel + '</span>' +
        '<span class="verified-badge">' + (o.status || 'Open') + '</span>' +
        (isMine ? '<span class="own-post-badge">Your Post</span>' : '') +
        '</div>' +
        '<div class="product-body">' +
        '<h3 class="product-title" data-action="view-franchise" data-id="' + o.id + '">' + SU.escapeHtml(o.title) + '</h3>' +
        //'<div class="price-locked"><span>Locked</span><span>Login to view investment</span></div>' +
        /*(state.auth.loggedIn
          ? '<div class="price-row"><span class="price">' + investText + '</span><span class="price-unit">investment</span></div>'
          : '<div class="price-locked"><span>Locked</span><span>Login to view investment</span></div>') +
            */
        '<div class="price-locked"><span>Locked</span><span>Login to view wholesale price</span></div>' +
        '<div class="min-order">Investment: ' + investText + ' · ' + spaceText + '</div>' +
        '<div class="seller-block">' +
        '<div class="contact-locked"><span>Seller contact hidden</span><span>' + SU.escapeHtml(o.city) + (o.area ? ' · ' + SU.escapeHtml(o.area) : '') + '</span></div>' +
        '</div>' +
        '<div class="product-actions">' + buttonHtml + '</div>' +
        '</div></article>';
    }).join('');
  }

  /* ================= RENDERERS ================= */
  function renderWelcomeShowcase() {
    const grid = $('#welcomeShowcaseGrid');
    if (!grid) return;
    // ONLY render category showcase cards
    grid.innerHTML = WELCOME_CATEGORIES.map(function (c) {
      return '<button class="showcase-card" type="button" data-action="showcase-cat" data-category="' + SU.escapeHtml(c.key) + '">' +
        '<div class="showcase-img"><img src="' + SU.escapeHtml(c.image) + '" alt="' + SU.escapeHtml(c.title) + '" loading="lazy"></div>' +
        '<div class="showcase-body"><strong>' + SU.escapeHtml(c.title) + '</strong><span>' + SU.escapeHtml(c.sub) + '</span></div></button>';
    }).join('');
  }


  function productPhoto(p) {
    return p.image || SU.categoryFallbackImage(p.category);
  }

  function productCardHtml(p, isSavedView) {
    const wished = !!state.shortlist[String(p.id)];
    const isUnavailable = p.status === 'Paused';
    const isAlertSet = !!state.restockAlerts[String(p.id)];
    const catLabel = CATEGORY_NAMES[p.category] || p.category;
    const imgSrc = productPhoto(p);
    const pid = String(p.id);
    if (!state.auth.loggedIn) {
      return '<article class="product-card' + (isUnavailable ? ' is-unavailable' : '') + '">' +
        '<div class="product-art" data-action="details" data-id="' + pid + '"><img src="' + SU.escapeHtml(imgSrc) + '" alt="' + SU.escapeHtml(p.name) + '" loading="lazy">' +
        '<span class="category-pill">' + SU.escapeHtml(catLabel) + '</span>' +
        (isUnavailable ? '<span class="unavailable-badge">Currently Unavailable</span>' : (p.verified ? '<span class="verified-badge">Verified</span>' : '')) + '</div>' +
        '<div class="product-body"><h3 class="product-title" data-action="details" data-id="' + pid + '">' + SU.escapeHtml(p.name) + '</h3>' +
        '<div class="price-locked"><span>Locked</span><span>Login to view wholesale price</span></div>' +
        '<div class="min-order">Min. order: ' + p.moq + ' ' + p.unit + '</div>' +
        '<div class="seller-block"><div class="contact-locked"><span>Seller contact hidden</span><span>' + SU.escapeHtml(p.city) + '</span></div></div>' +
        '<div class="product-actions"><button class="btn" type="button" data-action="open-auth" data-mode="login">Login to View Price & Deal</button></div></div></article>';
    }
    let actionButtons = '';
    if (isUnavailable) {
      actionButtons = '<button class="btn notify-btn' + (isAlertSet ? ' active' : '') + '" type="button" data-action="notify-restock" data-id="' + pid + '">' + (isAlertSet ? 'Will notify you' : 'Notify me when in stock') + '</button>' +
        (isSavedView ? '<button class="btn secondary small" type="button" data-action="wish" data-id="' + pid + '">Remove</button>' : '');
    } else {
      actionButtons = '<button class="btn enquiry" type="button" data-action="inquiry" data-id="' + pid + '">Make a Deal</button>' +
        (isSavedView ? '<button class="btn secondary small" type="button" data-action="wish" data-id="' + pid + '">Remove</button>' :
          '<button class="btn secondary small" type="button" data-action="chat-seller" data-id="' + pid + '">Chat</button>');
    }
    return '<article class="product-card' + (isUnavailable ? ' is-unavailable' : '') + '">' +
      '<div class="product-art" data-action="details" data-id="' + pid + '"><img src="' + SU.escapeHtml(imgSrc) + '" alt="' + SU.escapeHtml(p.name) + '" loading="lazy">' +
      '<span class="category-pill">' + SU.escapeHtml(catLabel) + '</span>' +
      (isUnavailable ? '<span class="unavailable-badge">Currently Unavailable</span>' : (p.verified ? '<span class="verified-badge">Verified</span>' : '')) +
      '<button class="wish-btn ' + (wished ? 'active' : '') + '" type="button" data-action="wish" data-id="' + pid + '" title="' + (wished ? 'Remove from saved' : 'Save to shortlist') + '">' + (wished ? '❤' : '♡') + '</button></div>' +
      '<div class="product-body"><h3 class="product-title" data-action="details" data-id="' + pid + '">' + SU.escapeHtml(p.name) + '</h3>' +
      '<div class="price-row"><span class="price">' + SU.money(p.price) + '</span><span class="price-unit">/ ' + SU.singular(p.unit) + '</span></div>' +
      '<div class="min-order">' + (isUnavailable ? 'Temporarily paused by seller' : ('Min. order: ' + p.moq + ' ' + p.unit + ' - ' + p.qty.toLocaleString('en-IN') + ' available')) + '</div>' +
      '<div class="seller-block"><div class="seller-row"><span class="seller-name">' + SU.escapeHtml(p.seller) + '</span><span class="seller-city">' + SU.escapeHtml(p.city) + '</span></div>' +
      '<div class="seller-trust-line"><span class="seller-rating">' + SU.escapeHtml(p.rating || '4.6') + ' star</span><span>' + SU.escapeHtml(p.type) + '</span>' +
      (p.years ? '<span>- ' + SU.escapeHtml(p.years) + '</span>' : '') + (p.gst ? '<span>- GST</span>' : '') + '</div>' +
      (p.sellerEmail ? '<div class="seller-email-line">' + SU.escapeHtml(p.sellerEmail) + '</div>' : '') + '</div>' +
      '<div class="product-actions">' + actionButtons + '</div></div></article>';
  }

  function hasActiveFilters() {
    const f = state.filters;
    return !!(f.q || f.city || f.category !== 'All' || f.type || f.verified || f.minPrice > 0 || f.maxPrice < Infinity || f.sort !== 'recommended');
  }

  function renderProducts() {
    const f = state.filters;
    let arr = SU.filterProducts(state.products, f);
    arr = SU.sortProducts(arr, f.sort);
    $('#resultCount').textContent = arr.length + ' item' + (arr.length === 1 ? '' : 's');
    $('#resultHeading').textContent = f.category === 'All' ? 'All Deals' : (CATEGORY_NAMES[f.category] || f.category);
    $('#clearFiltersBtn').hidden = !hasActiveFilters();
    const grid = $('#productGrid');
    if (!arr.length) {
      grid.innerHTML = '<div class="empty-state"><span class="big">Search</span><h3>No items match these filters</h3><button class="btn secondary" type="button" data-action="reset-filters">Reset all filters</button></div>';
      return;
    }
    grid.innerHTML = arr.map(p => productCardHtml(p, false)).join('');
  }

  function renderSaved() {
    const grid = $('#savedGrid');
    const q = (savedSearchQuery || '').toLowerCase().trim();

    // 1. Get all saved products
    let saved = state.products.filter(p => !!state.shortlist[String(p.id)]);

    // 2. Filter by search query if present
    if (q) {
      saved = saved.filter(p => {
        const searchText = (p.name + ' ' + p.seller + ' ' + p.city + ' ' + p.category).toLowerCase();
        return searchText.indexOf(q) !== -1;
      });
    }

    // 3. Render
    if (!saved.length) {
      grid.innerHTML = '<div class="empty-state"><span class="big">Heart</span><h3>' +
        (q ? 'No saved items match "' + SU.escapeHtml(q) + '".' : 'No saved items yet') +
        '</h3><button class="btn" type="button" data-action="go-page" data-target="marketplace">Browse Marketplace</button></div>';
    } else {
      grid.innerHTML = saved.map(p => productCardHtml(p, true)).join('');
    }

    // 4. Update count label
    const countEl = $('#savedSearchCount');
    if (countEl) {
      countEl.textContent = q ? saved.length + ' of ' + state.products.filter(x => !!state.shortlist[String(x.id)]).length + ' shown' : '';
    }
  }

  function dealStatusClass(status) {
    if (status === 'New') return 'pending';
    if (status === 'Countered') return 'blue';
    if (status === 'Declined' || status === 'Cancelled') return 'red';
    return '';
  }


  function renderDeals() {
    const q = (dealSearchQuery || '').toLowerCase().trim();

    const renderRow = function (d) {
      const total = SU.calculateDealTotal(d.qty, d.offerPrice);
      const priceCell = d.offerPrice !== d.listedPrice ?
        '<b>' + SU.money(d.offerPrice) + '</b> <span class="muted">(listed ' + SU.money(d.listedPrice) + ')</span>' :
        '<b>' + SU.money(d.offerPrice) + '</b>';
      const counterparty = d.direction === 'received' ? d.counterparty : d.counterparty;
      const dateStr = d.date || '—';
      return '<tr><td><b>' + shortDealId(d.id) + '</b></td><td>' + SU.escapeHtml(d.product) + '</td><td>' + SU.escapeHtml(counterparty) + '</td><td>' + d.qty + ' ' + d.unit + '</td><td>' + priceCell + '<div class="muted">Total ' + SU.money(total) + '</div></td><td class="muted">' + dateStr + '</td><td><span class="status ' + dealStatusClass(d.status) + '">' + d.status + '</span></td><td><button class="btn secondary small" type="button" data-action="open-deal" data-id="' + d.id + '">Open Deal</button></td></tr>';
    };

    // Filter received deals
    const filteredReceived = state.received.filter(function (d) {
      if (!q) return true;
      return (d.product + ' ' + d.counterparty + ' ' + d.id).toLowerCase().indexOf(q) !== -1;
    });

    // Filter sent deals
    const filteredSent = state.sent.filter(function (d) {
      if (!q) return true;
      return (d.product + ' ' + d.counterparty + ' ' + d.id).toLowerCase().indexOf(q) !== -1;
    });

    $('#receivedRows').innerHTML = filteredReceived.map(renderRow).join('') || '<tr><td colspan="8" class="muted">' + (q ? 'No deals match "' + SU.escapeHtml(q) + '".' : 'No offers from buyers yet.') + '</td></tr>';
    $('#sentRows').innerHTML = filteredSent.map(renderRow).join('') || '<tr><td colspan="8" class="muted">' + (q ? 'No deals match "' + SU.escapeHtml(q) + '".' : 'You have not made any deals yet. Browse the Marketplace to start!') + '</td></tr>';

    // Update badges with filtered counts
    $('#countReceivedDeals').textContent = state.received.length;
    $('#countSentDeals').textContent = state.sent.length;

    // Show result count next to search box
    const countEl = $('#dealSearchCount');
    if (countEl) {
      const activeTab = $('#dealsSentPanel').hidden ? 'received' : 'sent';
      const shown = activeTab === 'received' ? filteredReceived.length : filteredSent.length;
      const total = activeTab === 'received' ? state.received.length : state.sent.length;
      countEl.textContent = q ? shown + ' of ' + total + ' shown' : '';
    }

    updateBadges();
  }

  /* ---- stock notice: auto-hide + action stacking ---- */
  let notifIdCounter = 0;
  const activeNotifications = new Map();

  function showStockNotice(message, isRemoved, showUndo, undoCallback) {
    const stack = $('#notificationStack');
    if (!stack) return;

    const notifId = 'notif-' + (++notifIdCounter);
    const notif = document.createElement('div');
    notif.className = 'notification-item' + (isRemoved ? ' removed' : '');
    notif.id = notifId;

    let actionsHtml = '';
    if (showUndo && undoCallback) {
      actionsHtml += '<button class="undo-btn" data-notif-id="' + notifId + '">Undo</button>';
    }
    actionsHtml += '<button class="close-btn" data-notif-id="' + notifId + '">&times;</button>';

    notif.innerHTML =
      '<div class="notif-text">' + SU.escapeHtml(message) + '</div>' +
      '<div class="notif-actions">' + actionsHtml + '</div>';

    stack.appendChild(notif);

    // Store reference with undo callback
    activeNotifications.set(notifId, {
      element: notif,
      timer: null,
      undoCallback: undoCallback || null
    });

    // Auto-dismiss after 5 seconds
    const timer = setTimeout(function () {
      dismissNotification(notifId);
    }, 5000);
    activeNotifications.get(notifId).timer = timer;

    // Bind button events
    notif.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        const nid = btn.dataset.notifId;
        if (btn.classList.contains('undo-btn')) {
          const item = activeNotifications.get(nid);
          if (item && item.undoCallback) item.undoCallback();
        }
        dismissNotification(nid);
      });
    });
  }

  function dismissNotification(notifId) {
    const item = activeNotifications.get(notifId);
    if (!item) return;
    clearTimeout(item.timer);
    item.element.classList.add('dismissing');
    setTimeout(function () {
      if (item.element.parentNode) item.element.parentNode.removeChild(item.element);
      activeNotifications.delete(notifId);
    }, 300);
  }
  let listingSearchQuery = '';
  let dealSearchQuery = '';
  let savedSearchQuery = '';
  let oppView = 'franchise'; // 👈 ADD THIS LINE
  let wfView = 'all';
  let oppCategory = 'All';

  function renderListings() {
    const q = (listingSearchQuery || '').toLowerCase().trim();

    // Keep original array indices so Edit/Pause/Remove buttons still work while filtering
    const rows = state.listings
      .map(function (l, i) {
        return {
          l: l,
          i: i
        };
      })
      .filter(function (x) {
        if (!q) return true;
        return (x.l.name + ' ' + x.l.city + ' ' + x.l.category).toLowerCase().indexOf(q) !== -1;
      });

    $('#listingRows').innerHTML = rows.map(function (x) {
      const l = x.l,
        i = x.i;
      const thumb = l.image || SU.categoryFallbackImage(l.category);
      const waiting = l.status === 'Paused' && state.restockAlerts[String(l.id)];
      return '<tr><td><div class="table-item-cell"><img class="table-thumb" src="' + SU.escapeHtml(thumb) + '" alt=""><div><b>' + SU.escapeHtml(l.name) + '</b>' +
        (l.sellerEmail ? '<div class="owner-email">' + SU.escapeHtml(l.sellerEmail) + '</div>' : '') +
        (waiting ? '<div class="muted">Buyer waiting for restock</div>' : '') + '</div></div></td>' +
        '<td>' + SU.escapeHtml(l.city) + '</td><td>' + l.qty + ' ' + l.unit + '</td><td>' + SU.money(l.price) + '</td>' +
        '<td class="muted">' + (l.date || '—') + '</td>' +
        '<td><span class="status ' + (l.status === 'Paused' ? 'pending' : '') + '">' + l.status + '</span></td>' +
        '<td><div class="table-actions"><button class="btn secondary small" type="button" data-action="edit-listing" data-index="' + i + '">Edit</button>' +
        '<button class="btn secondary small" type="button" data-action="toggle-listing" data-index="' + i + '">' + (l.status === 'Paused' ? 'Publish' : 'Pause') + '</button>' +
        '<button class="btn danger small" type="button" data-action="remove-listing" data-index="' + i + '">Remove</button></div></td></tr>';
    }).join('') || '<tr><td colspan="7" class="muted">' + (q ? 'No products match "' + SU.escapeHtml(q) + '".' : 'You have no stock listed yet. Click "+ Sell Stock" to add a product.') + '</td></tr>';

    // Show result count next to search box
    const countEl = $('#listingSearchCount');
    if (countEl) countEl.textContent = q ? rows.length + ' of ' + state.listings.length + ' shown' : '';

    updateBadges();
  }



  function renderOrders() {
    const rows = $('#ordersRows');
    if (!rows) return;

    if (!state.orders || !state.orders.length) {
      rows.innerHTML = '<tr><td colspan="8" class="muted">No orders yet. Accept a deal to create your first order.</td></tr>';
      return;
    }

    rows.innerHTML = state.orders.map(function (o, i) {
      const isDelivered = o.status === 'Delivered';
      const isCompleted = o.status === 'Completed';
      const actionHtml = (isDelivered || isCompleted) ?
        '<span class="muted">Completed</span>' :
        '<button class="btn secondary small" type="button" data-action="mark-delivered" data-index="' + i + '">Mark Delivered</button>';

      const statusClass = o.status === 'Confirmed' ? 'pending' : (o.status === 'Delivered' ? '' : 'blue');

      return '<tr>' +
        '<td><b>' + SU.escapeHtml(o.id) + '</b></td>' +
        '<td>' + SU.escapeHtml(o.product) + '</td>' +
        '<td>' + SU.escapeHtml(o.business) + '</td>' +
        '<td>' + SU.escapeHtml(o.qty) + '</td>' +
        '<td><b>' + SU.money(o.total) + '</b></td>' +
        '<td>' + SU.escapeHtml(o.date) + '</td>' +
        '<td><span class="status ' + statusClass + '">' + o.status + '</span></td>' +
        '<td>' + actionHtml + '</td>' +
        '</tr>';
    }).join('');
  }

  function renderOppCatRail() {
    const rail = $('#oppCatRail');
    if (!rail) return;
    const cats = ['All', 'Food', 'Beverages', 'Packaging', 'Delivery', 'Industrial', 'Electronics', 'Fire Safety', 'Apparel', 'Medical', 'Hardware'];
    rail.innerHTML = cats.map(function (c) {
      const label = c === 'All' ? 'All Categories' : (CATEGORY_NAMES[c] || c);
      return '<button type="button" class="opp-cat-chip ' + (oppCategory === c ? 'active' : '') + '" data-action="opp-cat" data-cat="' + c + '">' + SU.escapeHtml(label) + '</button>';
    }).join('');
  }

  function renderOppCatRail() {
    const rail = $('#oppCatRail');
    if (!rail) return;
    const cats = ['All', 'Food', 'Beverages', 'Packaging', 'Delivery', 'Industrial', 'Electronics', 'Fire Safety', 'Apparel', 'Medical', 'Hardware'];
    rail.innerHTML = cats.map(c => {
      const label = c === 'All' ? 'All Categories' : (CATEGORY_NAMES[c] || c);
      return '<button type="button" class="opp-cat-chip ' + (oppCategory === c ? 'active' : '') + '" data-action="opp-cat" data-cat="' + c + '">' + SU.escapeHtml(label) + '</button>';
    }).join('');
  }

  function renderOpportunities() {
    const grid = $('#oppGrid');
    if (!grid) return;
    const q = ($('#oppSearch') ? ($('#oppSearch').value || '') : '').toLowerCase();
    const city = ($('#oppCity') ? $('#oppCity').value : '') || '';
    const list = state.opportunities.filter(function (o) {
      if (oppView === 'franchise' && o.kind !== 'franchise') return false;
      if (oppView === 'network' && o.kind === 'franchise') return false;
      if (city && o.city !== city) return false;
      if (q && (o.title + ' ' + o.company + ' ' + o.category + ' ' + o.city + ' ' + (o.area || '')).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $('#oppCount').textContent = list.length + ' opportunit' + (list.length === 1 ? 'y' : 'ies');
    $('#oppHeading').textContent = oppView === 'franchise' ? 'Franchise models' : 'Distributors & warehouses wanted';
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state"><span class="big">Opportunity</span><h3>No opportunities match your filters</h3><button class="btn secondary" type="button" data-action="opp-reset">Reset</button></div>';
      return;
    }
    grid.innerHTML = list.map(function (o) {
      const badgeLabel = CATEGORY_NAMES[o.category] || o.category;
      const oppImg = o.image || (o.kind === 'franchise' ? 'assets/opp-franchise.jpg' : o.kind === 'distributor' ? 'assets/cat-delivery.jpg' : 'assets/cat-all.jpg');
      const investText = o.investMax > 0 ? '₹' + o.investMin + '-' + o.investMax + ' L' : 'Contact';
      const spaceText = o.space ? o.space + ' sq ft' : 'Flexible';
      const isMine = state.auth.loggedIn && SU.isOpportunityOwner(o, state.business.name);
      const media = (o.mediaType === 'video' && o.video) ?
        '<video src="' + SU.escapeHtml(o.video) + '" muted loop playsinline style="width:100%;height:100%;object-fit:cover;" onmouseover="this.play()" onmouseout="this.pause()"></video>' :
        '<img src="' + SU.escapeHtml(oppImg) + '" alt="' + SU.escapeHtml(o.title) + '" loading="lazy">';

      // 👇 SAME STYLE AS PRODUCT CARD
      return '<article class="product-card">' +
        '<div class="product-art" data-action="view-franchise" data-id="' + o.id + '">' +
        media +
        '<span class="category-pill">' + SU.escapeHtml(badgeLabel) + '</span>' +
        '<span class="verified-badge">' + (o.status || 'Open') + '</span>' +
        (isMine ? '<span class="own-post-badge">Your Post</span>' : '') +
        '</div>' +
        '<div class="product-body">' +
        '<h3 class="product-title" data-action="view-franchise" data-id="' + o.id + '">' + SU.escapeHtml(o.title) + '</h3>' +
        '<div class="price-locked"><span>Locked</span><span>Login to view investment</span></div>' +
        '<div class="min-order">Investment: ' + investText + ' · ' + spaceText + '</div>' +
        '<div class="seller-block">' +
        (state.auth.loggedIn ?
          '<div class="seller-row"><span class="seller-name">' + SU.escapeHtml(o.company) + '</span><span class="seller-city">' + (o.applicants || 0) + ' applicants</span></div>' :
          '<div class="contact-locked"><span>Seller contact hidden</span><span>' + SU.escapeHtml(o.city) + (o.area ? ' · ' + SU.escapeHtml(o.area) : '') + '</span></div>') +
        // '<div class="contact-locked"><span>Seller contact hidden</span><span>' + SU.escapeHtml(o.city) + (o.area ? ' · ' + SU.escapeHtml(o.area) : '') + '</span></div>' +
        '</div>' +
        '<div class="product-actions">' +
        (isMine ?
          '<button class="btn" type="button" data-action="edit-opportunity" data-id="' + o.id + '">Edit Post</button>' +
          '<button class="btn secondary" type="button" data-action="toggle-post" data-id="' + o.id + '">' + (o.status === 'Closed' ? 'Reopen' : 'Close') + '</button>' :
          (!state.auth.loggedIn ?
            '<button class="btn enquiry" type="button" data-action="open-auth" data-mode="login">Login to View &amp; Apply</button>' :
            '<button class="btn secondary" type="button" data-action="view-franchise" data-id="' + o.id + '">View Details</button>' +
            '<button class="btn enquiry" type="button" data-action="apply" data-id="' + o.id + '">Apply Now</button>')) +
        '</div>' +
        '</div></article>';
    }).join('');
  }

  function findDeal(id) {
    return state.received.find(d => d.id === id) || state.sent.find(d => d.id === id);
  }

  function renderDealRoom(id) {
    const d = findDeal(id);
    if (!d) return;
    const isReceived = d.direction === 'received';
    const isOpen = d.status === 'New' || d.status === 'Countered';
    const total = SU.calculateDealTotal(d.qty, d.offerPrice);
    $('#dealRoomTitle').textContent = 'Deal ' + shortDealId(d.id) + ' - ' + d.status;
    const historyHtml = (d.history || []).map(function (h) {
      const isMine = (isReceived && h.who === 'Seller') || (!isReceived && h.who === 'Buyer');
      return '<div class="deal-msg ' + (isMine ? 'mine' : '') + '"><div class="deal-msg-head"><strong>' + SU.escapeHtml(h.actor) + (h.price ? ' - Offered ' + SU.money(h.price) + '/unit' : '') + '</strong><span>' + SU.escapeHtml(fmtDealTime(h.time)) + '</span></div><div>' + SU.escapeHtml(h.text) + '</div></div>';
    }).join('');
    let controlsHtml = '';
    if (d.status === 'Accepted') {
      controlsHtml = '<div class="deal-total-bar"><span>Deal confirmed and added to Orders</span><button class="btn small" type="button" data-action="go-page-close" data-target="orders">View Orders</button></div>';
    } else if (!isOpen) {
      controlsHtml = '<p class="help">This deal is ' + d.status.toLowerCase() + '.</p>';
    } else {
      const canAccept = isReceived || d.status === 'Countered';
      const acceptLabel = isReceived ? 'Accept Offer & Confirm Order' : 'Accept Seller Price (' + SU.money(d.offerPrice) + ')';
      const declineLabel = isReceived ? 'Decline' : 'Cancel Deal';
      controlsHtml = '<form id="dealCounterForm" class="counter-box" data-deal-id="' + d.id + '"><div class="form-grid">' +
        '<div class="form-group"><label for="dcPrice">' + (isReceived ? 'Counter price (Rs. / unit)' : 'New offer price (Rs. / unit)') + '</label><input class="field" id="dcPrice" name="price" type="number" step="0.01" min="0.01" value="' + d.offerPrice + '" required></div>' +
        '<div class="form-group"><label for="dcNote">Message</label><input class="field" id="dcNote" name="note" maxlength="250" placeholder="Add a short reply..."></div></div>' +
        '<div class="modal-actions"><button class="btn danger small" type="button" data-action="deal-close" data-id="' + d.id + '">' + declineLabel + '</button>' +
        '<button class="btn secondary" type="submit">Send Price Update</button>' +
        (canAccept ? '<button class="btn" type="button" data-action="deal-accept" data-id="' + d.id + '">' + acceptLabel + '</button>' : '') + '</div></form>';
    }
    $('#dealRoomBody').innerHTML = '<div class="deal-summary-box"><div><strong>' + SU.escapeHtml(d.product) + '</strong><div class="muted">' + (isReceived ? 'Buyer: ' : 'Seller: ') + SU.escapeHtml(d.counterparty) + ' - Qty: ' + d.qty + ' ' + d.unit + '</div></div><div class="deal-listed-price">' + SU.money(d.offerPrice) + ' / ' + SU.singular(d.unit) + '</div></div>' +
      '<div class="deal-total-bar"><span>Deal Total (' + d.qty + ' ' + d.unit + ')</span><strong>' + SU.money(total) + '</strong></div>' +
      '<div class="deal-timeline">' + historyHtml + '</div>' + controlsHtml;
  }

  function updateBadges() {
    const activeReceived = SU.countNewInquiries(state.received);
    const activeSent = state.sent.filter(d => d.status === 'Countered').length;
    const savedCount = Object.keys(state.shortlist).filter(k => state.shortlist[k]).length;
    const setBadge = function (el, count) {
      if (!el) return;
      el.textContent = count;
      el.hidden = count <= 0;
    };
    setBadge($('#badgeDeals'), activeReceived + activeSent);
    setBadge($('#badgeDealsNav'), activeReceived + activeSent);
    setBadge($('#badgeDealsMobile'), activeReceived + activeSent);
    setBadge($('#badgeSaved'), savedCount);
    setBadge($('#badgeSavedNav'), savedCount);
    setBadge($('#badgeEmails'), state.sentEmails.length);
    setBadge($('#badgeEmailsNav'), state.sentEmails.length);
    const bl = $('#badgeListings');
    if (bl) bl.textContent = state.listings.length;
    const sl = $('#statListings');
    if (sl) sl.textContent = state.listings.length;
    const sp = $('#statPublished');
    if (sp) sp.textContent = state.listings.filter(l => l.status === 'Published').length;
    const si = $('#statInquiries');
    if (si) si.textContent = activeReceived;
  }

  let toastTimer;

  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = '<span class="t-ico">OK</span>' + SU.escapeHtml(msg);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove('show');
    }, 2600);
  }

  /* ================= NAVIGATION ================= */
  function closeRail() {
    $('#workspaceRail').classList.remove('open');
    $('#railBackdrop').classList.remove('show');
  }

  function toggleRail() {
    const rail = $('#workspaceRail');
    const open = !rail.classList.contains('open');
    rail.classList.toggle('open', open);
    $('#railBackdrop').classList.toggle('show', open);
  }

  function showPage(rawName) {
    const name = rawName === 'inquiries' ? 'deals' : rawName;
    if (!state.auth.loggedIn && name !== 'marketplace') {
      $$('.page').forEach(p => p.classList.toggle('active', p.id === 'page-marketplace'));
      history.replaceState(null, '', '#marketplace');
      return;
    }
    if (!document.getElementById('page-' + name)) return;
    if (name === 'deals') {
      loadServerDeals();
    } // 👈 Reload deals when visiting the page
    if (name === 'orders') {
      loadServerOrders();
    }
    if (name === 'opportunities') {
      loadServerOpportunities();
    }
    $$('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + name));
    $$('.nav a').forEach(a => a.classList.toggle('active', a.dataset.page === name));
    $$('.header-actions [data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === name));
    $$('.mobile-bottom-nav .mb-item[data-page]').forEach(b => b.classList.toggle('active', b.dataset.page === name));
    history.replaceState(null, '', '#' + name);
    closeRail();
    if (name === 'saved') renderSaved();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  $$('.nav a, .header-actions [data-nav]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      showPage(a.dataset.page || a.dataset.nav);
    });
  });
  window.addEventListener('hashchange', function () {
    showPage((location.hash || '#marketplace').slice(1));
  });

  /* ================= FILTERS ================= */
  function promptGuestAuth(reason, mode) {
    const note = $('#authPromptNote');
    if (note) {
      if (reason) {
        note.textContent = reason;
        note.hidden = false;
      } else {
        note.hidden = true;
      }
    }
    setAuthMode(mode || 'login');
    openDialog('authDialog');
  }

  function applyFilters() {
    state.filters.q = $('#searchInput').value || '';
    state.filters.city = $('#locationFilter').value || '';
    state.filters.type = $('#typeFilter').value || '';
    state.filters.sort = $('#sortFilter').value || 'recommended';
    const priceVal = $('#priceFilter').value || '';
    if (!priceVal) {
      state.filters.minPrice = 0;
      state.filters.maxPrice = Infinity;
    } else {
      const parts = priceVal.split('-');
      state.filters.minPrice = Number(parts[0] || 0);
      state.filters.maxPrice = Number(parts[1] || Infinity);
    }
    const gateBanner = $('#guestGateBanner');
    if (gateBanner) gateBanner.hidden = state.auth.loggedIn || !state.filters.q.trim();
    renderProducts();
  }
  $('#searchInput').addEventListener('input', applyFilters);
  $('#searchInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !state.auth.loggedIn) {
      e.preventDefault();
      promptGuestAuth('Please sign up or log in to search products.', 'signup');
    }
  });
  $('#locationFilter').addEventListener('change', function () {
    if (!state.auth.loggedIn) {
      this.value = '';
      promptGuestAuth('Sign up or log in to filter suppliers by city.', 'signup');
      return;
    }
    applyFilters();
  });
  $('#typeFilter').addEventListener('change', function () {
    if (!state.auth.loggedIn) {
      this.value = '';
      promptGuestAuth('Sign up or log in to filter by supplier type.', 'signup');
      return;
    }
    applyFilters();
  });
  $('#priceFilter').addEventListener('change', applyFilters);
  $('#sortFilter').addEventListener('change', applyFilters);

  function resetFilters() {
    $('#searchInput').value = '';
    $('#locationFilter').value = '';
    $('#typeFilter').value = '';
    $('#priceFilter').value = '';
    $('#sortFilter').value = 'recommended';
    state.filters.category = 'All';
    state.filters.verified = false;
    const vChip = $('#verifiedChip');
    vChip.classList.remove('active');
    vChip.setAttribute('aria-pressed', 'false');
    $$('.cat-tile').forEach(t => {
      const active = t.dataset.category === 'All';
      t.classList.toggle('active', active);
      t.setAttribute('aria-pressed', String(active));
    });
    applyFilters();
  }
  $$('.cat-tile').forEach(function (tile) {
    tile.addEventListener('click', function () {
      if (!state.auth.loggedIn && tile.dataset.category !== 'All') {
        promptGuestAuth('Please sign up or log in to explore this category.', 'signup');
        return;
      }
      $$('.cat-tile').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-pressed', 'false');
      });
      tile.classList.add('active');
      tile.setAttribute('aria-pressed', 'true');
      state.filters.category = tile.dataset.category;
      renderProducts();
    });
  });
  //if ($('#oppSearch')) $('#oppSearch').addEventListener('input', renderOpportunities);  //$('#oppSearch').addEventListener('input', renderOpportunities);
  // $('#oppCity').addEventListener('change', renderOpportunities);
  //if ($('#oppCity')) $('#oppCity').addEventListener('change', renderOpportunities);  function openDialog(id) {
  if ($('#oppSearch')) $('#oppSearch').addEventListener('input', renderOpportunities);
  if ($('#oppCity')) $('#oppCity').addEventListener('change', renderOpportunities);

  function openDialog(id) {
    const d = document.getElementById(id);
    if (d && d.showModal) d.showModal();
  }

  function closeDialogs() {
    $$('dialog[open]').forEach(d => d.close());
  }
  $$('[data-action="close-dialog"]').forEach(b => b.addEventListener('click', closeDialogs));
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) {
      if (e.target === d) d.close();
    });
  });

  /* ---- LIVE DEAL TOTAL (fixed: no undefined f, price-compare guard) ---- */
  function updateDealPreviewTotal() {
    const form = $('#inquiryForm');
    if (!form || !form.elements.productId) return;
    const p = findProductById(form.elements.productId.value);
    if (!p) return;
    const qty = Number(form.elements.qty.value || 0);
    const typed = form.elements.offerPrice.value;
    const offer = typed ? Number(typed) : p.price;
    $('#ifDealTotal').textContent = SU.money(SU.calculateDealTotal(qty, offer));
    const bd = $('#ifTotalBreakdown');
    if (bd) bd.textContent = qty + ' x ' + SU.money(offer) + ' / ' + SU.singular(p.unit);
    const cmp = $('#ifPriceCompare');
    if (cmp) {
      if (typed && offer < p.price) {
        $('#ifSavings').textContent = SU.money(p.price - offer);
        cmp.hidden = false;
      } else {
        cmp.hidden = true;
      }
    }
  }
  $('#ifQty').addEventListener('input', updateDealPreviewTotal);
  $('#ifOfferPrice').addEventListener('input', updateDealPreviewTotal);

  /* ================= AUTH / SESSION ================= */
  const SESSION_KEY = 'su_demo_session_v1';

  // function saveSession() {
  //   try {
  //     sessionStorage.setItem(SESSION_KEY, JSON.stringify({
  //       loggedIn: state.auth.loggedIn,
  //       business: state.business,
  //       sentEmails: state.sentEmails,
  //       shortlist: state.shortlist, // 👈 ADD THIS
  //       applications: state.applications,
  //      applicants: state.applicants    
  //     }));
  //   } catch (_) {}
  // }
  // ===== SESSION (JWT) HELPERS — added for Checklist #2 =====
 
function writeAppSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({
      loggedIn: state.auth.loggedIn,
      business: state.business,
      sentEmails: state.sentEmails,
      shortlist: state.shortlist,
      applications: state.applications,
      applicants: state.applicants
    }));
  } catch (_) {}
}
function saveSession(token, user) {
  if (token) localStorage.setItem('sua_token', token);
  if (user)  localStorage.setItem('sua_user', JSON.stringify(user));
  if (user)  window.__suaUser = user;
  writeAppSession();   // <-- keeps the 8 old saveSession() calls working
}
function getSession() {
  const t = localStorage.getItem('sua_token');
  const u = localStorage.getItem('sua_user');
  return t ? { token: t, user: u ? JSON.parse(u) : null } : null;
}
function clearSession() {
  localStorage.removeItem('sua_token');
  localStorage.removeItem('sua_user');
  window.__suaUser = null;
  try { sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
}
function syncHeader() {
  const s = getSession();
  const loggedIn = !!s;
  document.querySelectorAll('[data-action="open-auth"], [data-action="login"], [data-action="signup"]').forEach(el => {
    if (el) el.style.display = loggedIn ? 'none' : '';
  });
  const chip = document.querySelector('#userChip, .user-chip, [data-action="open-workspace"]');
  if (chip) chip.style.display = loggedIn ? '' : 'none';
  if (loggedIn && s.user) {
    const nameEl = document.querySelector('#userChipName, .user-chip-name');
    if (nameEl) nameEl.textContent = s.user.name || s.user.owner || 'Account';
  }
}
document.addEventListener('DOMContentLoaded', () => { syncHeader(); });
// ===== END SESSION HELPERS =====

  function loadSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && saved.loggedIn && saved.business) {
        state.auth.loggedIn = true;
        Object.assign(state.business, saved.business);
        if (Array.isArray(saved.sentEmails)) state.sentEmails = saved.sentEmails;
        if (saved.shortlist) state.shortlist = saved.shortlist;
        if (Array.isArray(saved.applications)) state.applications = saved.applications;
        if (Array.isArray(saved.applicants)) state.applicants = saved.applicants;
      }
    }
    // Fallback: if sessionStorage was cleared, restore from the stored JWT/user
    const s = getSession();
    if (s && s.user && !state.auth.loggedIn) {
      state.auth.loggedIn = true;
      Object.assign(state.business, s.user);
      const uid = s.user._id || s.user.id;
      if (uid) state.business._id = String(uid);
    }
  } catch (_) {}
}

  function sendUserEmailNotification(subject, body, targetEmail, silent) {
    const to = targetEmail || state.business.email || 'account@signupalpha.in';
    const timeStr = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
    state.sentEmails.unshift({
      id: 'MAIL-' + (1001 + state.sentEmails.length),
      to: to,
      subject: subject,
      body: body,
      time: 'Today, ' + timeStr
    });
    if (state.sentEmails.length > 40) state.sentEmails.length = 40;
    saveSession();
    updateBadges();
    if ($('#emailsDialog') && $('#emailsDialog').open) renderEmailLog();
    if (!silent) toast('Email sent to ' + to + ': ' + subject);
  }

  function renderEmailLog() {
    const list = $('#emailLogList');
    if (!list) return;
    list.innerHTML = state.sentEmails.map(function (m) {
      return '<article class="email-log-item"><div class="eli-top"><strong>' + SU.escapeHtml(m.subject) + '</strong><span class="status">Sent</span></div><div class="eli-meta">To: ' + SU.escapeHtml(m.to) + ' - ' + SU.escapeHtml(m.time) + ' - ' + m.id + '</div><div class="eli-body">' + SU.escapeHtml(m.body) + '</div></article>';
    }).join('') || '<div class="muted">No email notifications sent yet in this session.</div>';
  }

  function setAuthMode(mode) {
    const isSignup = mode === 'signup';
    const shell = $('.auth-shell');
    if (shell) shell.classList.toggle('signup-mode', isSignup);
    if ($('#authFormStep')) $('#authFormStep').hidden = false;
    if ($('#authVerifyStep')) $('#authVerifyStep').hidden = true;
    $('#authModeInput').value = isSignup ? 'signup' : 'login';
    $('#authTabLogin').classList.toggle('active', !isSignup);
    $('#authTabSignup').classList.toggle('active', isSignup);
    $('#authTabLogin').setAttribute('aria-pressed', String(!isSignup));
    $('#authTabSignup').setAttribute('aria-pressed', String(isSignup));
    $('#signupOnlyFields').hidden = !isSignup;
    const loginExtras = $('#loginOnlyExtras');
    if (loginExtras) loginExtras.hidden = isSignup;
    const lbl = $('#authContactLabel');
    if (lbl) lbl.textContent = isSignup ? 'Email address (for verification) *' : 'Mobile number or email *';
    const brandTitle = $('#authBrandTitle');
    const brandSub = $('#authBrandSubtitle');
    if (brandTitle) brandTitle.textContent = isSignup ? 'Start your business' : 'Welcome back';
    if (brandSub) brandSub.textContent = isSignup ? 'Join 10,000+ verified Indian suppliers & buyers. Free forever.' : 'Log in to continue your wholesale journey.';
    const benefits = $('#authBenefits');
    if (benefits) benefits.innerHTML = isSignup ? '<li>Free forever - no credit card</li><li>Verified supplier badge in 2 min</li><li>Direct buyer chat & deal room</li>' : '<li>Live wholesale prices</li><li>Direct seller contacts</li><li>WhatsApp-style chat inbox</li>';
    const heading = $('#authDialogTitle');
    const sub = $('#authSubheading');
    if (heading) heading.textContent = isSignup ? 'Create your business account' : 'Welcome back';
    if (sub) sub.textContent = isSignup ? 'Fill in your details to unlock the full marketplace' : 'Enter your credentials to unlock the marketplace';
    if ($('#authPassword')) $('#authPassword').value = '';
    if (isSignup && $('#authContact').value === 'sales@iwordtech.in') {
      $('#authContact').value = '';
    } else if (!isSignup && !$('#authContact').value) {
      $('#authContact').value = 'sales@iwordtech.in';
      $('#authPassword').value = 'demo1234';
    }
    $('#authSubmitBtn').textContent = isSignup ? 'Sign Up & Send Verification Email' : 'Login & Unlock Marketplace';
    const hint = $('#authSwitchHint');
    if (hint) hint.innerHTML = isSignup ? 'Already have an account? <button type="button" class="link-btn" data-action="auth-tab" data-mode="login">Log in</button>' : 'New to SignUpAlpha? <button type="button" class="link-btn" data-action="auth-tab" data-mode="signup">Create free account</button>';
    $('#authError').hidden = true;
  }
  let resendCooldownTimer = null;

  function startResendCooldown(btn, statusEl) {
    if (!btn) return;
    let secs = 15;
    btn.disabled = true;
    btn.textContent = 'Resend (' + secs + 's)';
    if (statusEl) statusEl.textContent = 'Verification email sent!';
    clearInterval(resendCooldownTimer);
    resendCooldownTimer = setInterval(function () {
      secs -= 1;
      if (secs <= 0) {
        clearInterval(resendCooldownTimer);
        btn.disabled = false;
        btn.textContent = 'Send / Resend Email';
      } else {
        btn.textContent = 'Resend (' + secs + 's)';
      }
    }, 1000);
  }

  /* ---- PROFILE ---- */
  function setProfileEditMode(isEditing) {
    state.profileEditing = !!isEditing;
    const readView = $('#profileReadView');
    const form = $('#profileForm');
    const badge = $('#profileModeBadge');
    const btn = $('#editProfileBtn');
    if (readView) readView.hidden = state.profileEditing;
    if (form) form.hidden = !state.profileEditing;
    if (badge) {
      badge.textContent = state.profileEditing ? 'Editing' : 'View mode';
      badge.className = 'status ' + (state.profileEditing ? 'pending' : 'blue');
    }
    if (btn) btn.hidden = state.profileEditing;
    if (state.profileEditing) syncProfileForm();
  }

  function renderProfileReadView() {
    try {
      const b = state.business;
      safeSetText('#prOwner', b.owner || 'Not added yet');
      safeSetText('#prName', b.name || 'Not added yet');
      safeSetText('#prType', b.type || 'Not added yet');
      safeSetText('#prLocation', [b.city, b.state].filter(Boolean).join(', ') || 'Not added yet');
      safeSetText('#prPhone', b.phone || 'Not added yet');
      safeSetText('#prEmail', b.email ? (b.email + (b.emailVerified !== false ? ' (Verified)' : ' (Unverified)')) : 'Not added yet');
      safeSetText('#prGst', b.gst || 'Not added yet');
      safeSetText('#prPlan', b.plan || 'Standard Free');
      safeSetText('#prDesc', b.description || 'Not added yet');

      const evStatus = $('#profileEmailStatus');
      const evControls = $('#profileEmailVerifyControls');
      const evHint = $('#profileEmailHint');
      const isVerified = !!(b.email && b.emailVerified !== false);
      if (evStatus) {
        evStatus.textContent = isVerified ? 'Verified' : 'Verification needed';
        evStatus.className = 'status ' + (isVerified ? '' : 'pending');
      }
      if (evControls) evControls.hidden = isVerified || !b.email;
      if (evHint) evHint.textContent = isVerified ? ('Verified (' + b.email + '). You receive automatic alerts.') : (b.email ? ('Click below to send a 6-digit code to ' + b.email + '.') : 'Add an email address via Edit Profile.');
    } catch (err) {
      console.warn('renderProfileReadView error:', err);
    }
  }

  function syncProfileForm() {
    const form = $('#profileForm');
    if (!form) return;
    form.elements.owner.value = state.business.owner || '';
    form.elements.name.value = state.business.name || '';
    form.elements.type.value = state.business.type || 'Retailer / Buyer';
    form.elements.city.value = state.business.city || '';
    form.elements.state.value = state.business.state || '';
    form.elements.phone.value = state.business.phone || '';
    form.elements.email.value = state.business.email || '';
    form.elements.gst.value = state.business.gst || '';
    form.elements.description.value = state.business.description || '';
  }

  function renderVerification() {
    try {
      const customCount = state.products.filter(p => p.isCustom).length;
      const res = SU.calculateVerification(state.business, customCount);
      const pctText = res.percent + '%';
      const hasPlan = !!state.business.plan;

      // Rail verification elements
      safeSetText('#railVerifyBadge', pctText);
      safeSetText('#railVerifyPercent', pctText);
      const rBar = $('#railVerifyBar');
      if (rBar) rBar.style.width = pctText;
      const rWrap = $('#railVerifyBarWrap');
      if (rWrap) rWrap.setAttribute('aria-valuenow', String(res.percent));
      safeSetText('#railVerifyHint', res.isFullyVerified ? 'All checks complete! Your account is 100% Verified.' : (res.total - res.completed) + ' step(s) left to reach 100% Verified.');

      // Profile verification elements
      safeSetText('#profileVerifyPercent', pctText);
      const pBar = $('#profileVerifyBar');
      if (pBar) pBar.style.width = pctText;
      const pWrap = $('#profileVerifyBarWrap');
      if (pWrap) pWrap.setAttribute('aria-valuenow', String(res.percent));
      const pPill = $('#profileVerifyStatusPill');
      if (pPill) {
        pPill.textContent = res.isFullyVerified ? '100% Verified' : pctText + ' Verified';
        pPill.className = 'status ' + (res.isFullyVerified ? '' : 'pending');
      }
      safeSetText('#profileVerifySubtitle', res.isFullyVerified ? 'Congratulations! Suppliers and buyers see your Verified trust badge.' : 'Complete the remaining steps below to reach 100% Verified status.');

      const list = $('#profileVerifyChecklist');
      if (list) list.innerHTML = res.steps.map(function (s) {
        return '<li class="' + (s.done ? 'done' : '') + '"><span class="vc-ico">' + (s.done ? 'OK' : 'O') + '</span><span>' + SU.escapeHtml(s.label) + '</span></li>';
      }).join('');

      // Header crown/plan
      const hCrown = $('#headerCrownBadge');
      if (hCrown) hCrown.hidden = !hasPlan;
      const hPlanBtn = $('#headerPlanBtn');
      const hPlanLabel = $('#headerPlanLabel');
      if (hPlanBtn && hPlanLabel) {
        hPlanBtn.classList.toggle('active', hasPlan);
        hPlanLabel.textContent = hasPlan ? state.business.plan : 'Get Crown';
      }

      // Profile plan section
      const pTitle = $('#profilePlanTitle');
      const pSubTitle = $('#profilePlanSub');
      const pBtn = $('#profilePlanBtn');
      if (pTitle && pSubTitle && pBtn) {
        pTitle.textContent = hasPlan ? (state.business.plan + ' Active') : 'No Verified Buyer Plan Active';
        pSubTitle.textContent = hasPlan ? 'Your Verified Buyer Crown is visible on your profile and seller chats.' : 'Get a Crown badge to unlock priority supplier trust & instant chat';
        pBtn.textContent = hasPlan ? 'Switch Crown Plan' : 'View 3 Crown Plans';
      }
    } catch (err) {
      console.warn('renderVerification error:', err);
    }
  }

  function renderPlans() {
    $$('#plansGrid .plan-card').forEach(function (card) {
      const btn = card.querySelector('[data-action="select-plan"]');
      if (!btn) return;
      const plan = btn.dataset.plan;
      const active = state.business.plan === plan;
      card.classList.toggle('active-plan', active);
      const short = plan.replace(' Crown', '');
      btn.textContent = active ? ('✓ ' + short + ' Active') : ('Choose ' + short);
    });
  }

  function syncAuthUI() {
    try {
      const loggedIn = !!state.auth.loggedIn;
      document.body.classList.toggle('is-logged-in', loggedIn);
      document.body.classList.toggle('is-guest', !loggedIn);
      const hName = $('#headerBusinessName');
      if (hName) hName.textContent = state.business.name || 'My Business';
      $$('[data-initials]').forEach(el => {
        if (el) el.textContent = SU.initials(state.business.owner || state.business.name);
      });
      const pill = $('#memberWelcomePill');
      const title = $('#memberHeroTitle');
      if (pill && title && loggedIn) {
        pill.textContent = 'Welcome back, ' + (state.business.owner || state.business.name) + ' - ' + (state.business.city || 'India');
        title.textContent = state.business.name + ' - Source stock & close direct deals';
      }
      if (!loggedIn) {
        state.inboxOpen = false;
        const win = $('#inboxWindow');
        if (win) win.hidden = true;
        showPage('marketplace');
      } else {
        const gateBanner = $('#guestGateBanner');
        if (gateBanner) gateBanner.hidden = true;
        renderProfileReadView();
        setProfileEditMode(state.profileEditing);
        renderVerification();
        renderPlans();
        renderInbox();
        loadServerDeals();
        loadServerOrders();
        loadMyApplicants();
      }
      renderProducts();
      loadServerProducts();
      renderOpportunities();
      renderMyOpportunities();
      updateBadges();
      renderWelcomeShowcase();
      renderWelcomeFranchiseCards();
      renderWelcomeFranchiseCards();
    } catch (err) {
      console.error('syncAuthUI error:', err);
    }
  }
  /* robust _id extraction: works with _id, id, or nested user */
  function loginAsUser(profileUpdates, message) {
    Object.assign(state.business, profileUpdates);
    const uid = profileUpdates._id || profileUpdates.id || (profileUpdates.user && (profileUpdates.user._id || profileUpdates.user.id)) || '';
    if (uid) {
      state.business._id = String(uid);
      console.log('KEY state.business._id set to:', state.business._id);
    } else {
      console.warn('WARN login response had NO _id. Raw:', profileUpdates);
    }
    state.auth.loggedIn = true;
    state.profileEditing = false;
    closeDialogs();
    syncAuthUI();
    sendUserEmailNotification('Signed in to SignUpAlpha Network', 'You signed in as ' + (state.business.owner || state.business.name) + '.', null, true);
    //saveSession();
    toast(message || ('Welcome, ' + (state.business.owner || state.business.name) + '!'));
  }

  function logoutUser() {
  API.clearToken();
  
  // === STEP 3: Clear JWT & User from localStorage ===
  clearSession();
  syncHeader();
  // ================================================

  state.auth.loggedIn = false;
  state.inboxOpen = false;
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch (_) {}
    closeRail();
    closeDialogs();
    syncAuthUI();
    toast('Logged out. Viewing Demo Welcome Page.');
  }

  /* ================= CHAT ================= */
  function getUnreadChatCount() {
    return state.chats.reduce((sum, c) => sum + Number(c.unread || 0), 0);
  }

  function renderInbox() {
    if (!state.auth.loggedIn) return;
    const totalUnread = getUnreadChatCount();
    const uBadge = $('#inboxUnreadBadge');
    const mBadge = $('#badgeChatMobile');
    if (uBadge) {
      uBadge.textContent = totalUnread;
      uBadge.hidden = totalUnread <= 0;
    }
    if (mBadge) {
      mBadge.textContent = totalUnread;
      mBadge.hidden = totalUnread <= 0;
    }
    const latestThread = state.chats[0];
    const lPrev = $('#inboxLauncherPreview');
    if (lPrev && latestThread) {
      const last = latestThread.messages[latestThread.messages.length - 1];
      lPrev.textContent = totalUnread > 0 ? totalUnread + ' new message(s)' : (last ? last.text : 'Chat with suppliers');
    }
    const win = $('#inboxWindow');
    if (win) win.hidden = !state.inboxOpen;
    const q = ($('#chatSearchInput') ? $('#chatSearchInput').value : '').toLowerCase().trim();
    const listEl = $('#chatThreadList');
    if (listEl) {
      const filtered = state.chats.filter(c => !q || (c.peer + ' ' + (c.productRef || '')).toLowerCase().indexOf(q) !== -1);
      listEl.innerHTML = filtered.map(function (c) {
        const last = c.messages[c.messages.length - 1] || {
          text: 'Start conversation',
          time: ''
        };
        const isActive = c.id === state.activeChatId;
        return '<button type="button" class="wa-thread ' + (isActive ? 'active' : '') + '" data-action="select-chat" data-chat-id="' + c.id + '"><div class="wa-avatar">' + SU.escapeHtml(SU.initials(c.peer)) + '</div><div class="wa-thread-meta"><div class="wa-thread-top"><strong>' + SU.escapeHtml(c.peer) + '</strong><span>' + SU.escapeHtml(last.time) + '</span></div><div class="wa-thread-bottom"><small>' + SU.escapeHtml(last.text) + '</small>' + (c.unread > 0 ? '<span class="wa-unread-dot">' + c.unread + '</span>' : '') + '</div></div></button>';
      }).join('') || '<div class="muted" style="padding:14px">No chats match.</div>';
    }
    const active = state.chats.find(c => c.id === state.activeChatId) || state.chats[0];
    if (!active) return;
    state.activeChatId = active.id;
    $('#waActiveAvatar').textContent = SU.initials(active.peer);
    $('#waActiveName').textContent = active.peer + (active.city ? ' - ' + active.city : '');
    $('#waActiveStatus').textContent = active.online || 'Online';
    const banner = $('#waProductBanner');
    const refEl = $('#waProductRef');
    if (active.productRef) {
      banner.hidden = false;
      refEl.textContent = 'Product: ' + active.productRef;
    } else {
      banner.hidden = true;
    }
    const msgWrap = $('#waMessages');
    msgWrap.innerHTML = active.messages.map(function (m) {
      return '<div class="wa-bubble ' + (m.from === 'out' ? 'out' : 'in') + '"><div>' + SU.escapeHtml(m.text) + '</div><div class="wa-bubble-meta"><span>' + SU.escapeHtml(m.time) + '</span></div></div>';
    }).join('');
    msgWrap.scrollTop = msgWrap.scrollHeight;
  }

  function openSellerChat(product) {
    if (!state.auth.loggedIn) {
      openDialog('authDialog');
      return;
    }
    let chat = state.chats.find(c => c.peer === product.seller);
    if (!chat) {
      chat = {
        id: 'chat-' + Date.now(),
        peer: product.seller,
        city: product.city,
        productRef: product.name,
        unread: 0,
        online: 'Online - Replies in ~5 min',
        messages: [{
          from: 'in',
          text: 'Hello ' + (state.business.owner || 'there') + '! How many ' + product.unit + ' of ' + product.name + ' do you need?',
          time: 'Just now'
        }]
      };
      state.chats.unshift(chat);
    } else {
      chat.productRef = product.name;
      chat.unread = 0;
    }
    state.activeChatId = chat.id;
    state.inboxOpen = true;
    const shell = $('.wa-shell');
    if (shell) shell.classList.add('chat-open');
    renderInbox();
    const input = $('#waMessageInput');
    if (input) input.focus();
  }

  function sendChatMessage(text) {
    const clean = String(text || '').trim();
    if (!clean) return;
    const chat = state.chats.find(c => c.id === state.activeChatId);
    if (!chat) return;
    const nowTime = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
    chat.messages.push({
      from: 'out',
      text: clean,
      time: nowTime
    });
    chat.unread = 0;
    renderInbox();
    const targetChatId = chat.id;
    setTimeout(function () {
      const c = state.chats.find(x => x.id === targetChatId);
      if (!c) return;
      c.messages.push({
        from: 'in',
        text: 'Thanks for messaging ' + c.peer + '! Yes, stock is available in ' + (c.city || 'our warehouse') + '. We can share a GST quote right away.',
        time: new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit'
        })
      });
      if (!state.inboxOpen || state.activeChatId !== c.id) c.unread = (c.unread || 0) + 1;
      renderInbox();
    }, 850);
  }

  /* ================= CLICK DELEGATION ================= */
  document.addEventListener('click', async function (e) {
    const t = e.target.closest('[data-action]');
    if (!t) return;
    const action = t.dataset.action;
    if (action === 'toggle-rail') toggleRail();
    else if (action === 'close-rail') closeRail();
    else if (action === 'open-auth') promptGuestAuth('', t.dataset.mode || 'login');
    else if (action === 'auth-tab') setAuthMode(t.dataset.mode || 'login');
    else if (action === 'toggle-pw') {
      const pw = $('#authPassword');
      if (pw) pw.type = pw.type === 'password' ? 'text' : 'password';
    } else if (action === 'back-to-auth') {
      $('#authVerifyStep').hidden = true;
      $('#authFormStep').hidden = false;
      $('#authTitle').textContent = ($('#authModeInput').value === 'signup') ? 'Create Free Business Account' : 'Welcome to SignUpAlpha';
    } else if (action === 'resend-verify-email') {
      if (!state.pendingAuth) return;
      const newCode = SU.generateVerificationCode();
      state.pendingAuth.code = newCode;
      $('#demoCodeValue').textContent = newCode;
      $('#verifyError').hidden = true;
      sendUserEmailNotification('Resent: Verify your SignUpAlpha email', 'Your new 6-digit code is ' + newCode + '.', state.pendingAuth.email, true);
      startResendCooldown($('#resendCodeBtn'), $('#resendStatusText'));
      toast('Verification email resent to ' + state.pendingAuth.email);
    } else if (action === 'sample-login') loginAsUser({
      owner: 'IWord tech',
      name: 'IWord tech',
      type: 'Both',
      city: 'Nagpur',
      state: 'Maharashtra',
      phone: '9823011223',
      email: 'sales@iwordtech.in',
      emailVerified: true,
      gst: '',
      description: 'Wholesale supplier of commercial electrical appliances.'
    }, 'Signed in as Sample User (IWord tech)!');
    else if (action === 'logout') logoutUser();
    else if (action === 'open-emails') {
      closeRail();
      renderEmailLog();
      openDialog('emailsDialog');
    } else if (action === 'toggle-profile-edit') setProfileEditMode(true);
    else if (action === 'cancel-profile-edit') setProfileEditMode(false);
    else if (action === 'send-profile-verify') {
      if (!state.business.email) return;
      const code = SU.generateVerificationCode();
      state.business._pendingEmailCode = code;
      $('#profVerifyInputRow').hidden = false;
      $('#profVerifyCodeHint').textContent = 'Demo code sent: ' + code;
      sendUserEmailNotification('Verify your SignUpAlpha business email', 'Your 6-digit verification code is ' + code + '.', state.business.email, true);
      startResendCooldown($('#profSendVerifyBtn'), null);
      toast('Verification code sent to ' + state.business.email);
    } else if (action === 'confirm-profile-verify') {
      const entered = String($('#profVerifyCodeInput').value || '').trim();
      if (!entered || entered !== state.business._pendingEmailCode) {
        toast('Invalid code - check the demo code shown above');
        return;
      }
      state.business.emailVerified = true;
      delete state.business._pendingEmailCode;
      $('#profVerifyInputRow').hidden = true;
      $('#profVerifyCodeHint').textContent = '';
      saveSession();
      syncAuthUI();
      sendUserEmailNotification('Email Verified Successfully', 'Your email ' + state.business.email + ' is now verified.');
    } else if (action === 'open-plans') {
      closeRail();
      renderPlans();
      openDialog('plansDialog');
    } else if (action === 'select-plan') {
      state.business.plan = t.dataset.plan;
      saveSession();
      renderVerification();
      renderProfileReadView();
      renderPlans();
      closeDialogs();
      sendUserEmailNotification('Verified Buyer Plan Activated: ' + state.business.plan, 'Your ' + state.business.plan + ' badge is now active.');
    } else if (action === 'showcase-cat') {
      const cat = t.dataset.category;
      if (!state.auth.loggedIn) {
        promptGuestAuth('Sign up or log in to explore this category.', 'signup');
        return;
      }
      if (cat === 'Franchise' || cat === 'Warehouse') {
        showPage('opportunities');
        return;
      }
      state.filters.category = cat;
      $$('.cat-tile').forEach(tile => {
        const active = tile.dataset.category === cat;
        tile.classList.toggle('active', active);
        tile.setAttribute('aria-pressed', String(active));
      });
      renderProducts();
      $('#resultsSection').scrollIntoView({
        behavior: 'smooth'
      });
    } else if (action === 'toggle-inbox') {
      state.inboxOpen = !state.inboxOpen;
      if (state.inboxOpen) {
        const a = state.chats.find(c => c.id === state.activeChatId) || state.chats[0];
        if (a) a.unread = 0;
      }
      renderInbox();
    } else if (action === 'select-chat') {
      state.activeChatId = t.dataset.chatId;
      const a = state.chats.find(c => c.id === state.activeChatId);
      if (a) a.unread = 0;
      const shell = $('.wa-shell');
      if (shell) shell.classList.add('chat-open');
      renderInbox();
    } else if (action === 'chat-back') {
      const shell = $('.wa-shell');
      if (shell) shell.classList.remove('chat-open');
    } else if (action === 'quick-chat') sendChatMessage(t.dataset.text);
    else if (action === 'chat-seller') {
      closeDialogs();
      const p = findProductById(t.dataset.id);
      if (p) openSellerChat(p);
    } else if (action === 'search') {
      if (!state.auth.loggedIn) {
        promptGuestAuth('Please sign up or log in to search products.', 'signup');
        return;
      }
      showPage('marketplace');
      applyFilters();
    } else if (action === 'scroll-results') $('#resultsSection').scrollIntoView({
      behavior: 'smooth'
    });
    else if (action === 'go-page') showPage(t.dataset.target);
    else if (action === 'go-page-close') {
      closeDialogs();
      showPage(t.dataset.target);
    } else if (action === 'reset-filters') resetFilters();
    else if (action === 'toggle-verified') {
      if (!state.auth.loggedIn) {
        promptGuestAuth('Sign up or log in to filter verified suppliers.', 'signup');
        return;
      }
      state.filters.verified = !state.filters.verified;
      t.classList.toggle('active', state.filters.verified);
      t.setAttribute('aria-pressed', String(state.filters.verified));
      renderProducts();
    } else if (action === 'open-listing') {
      closeRail();
      const form = $('#listingForm');
      form.reset();
      $('#lfEditId').value = '';
      $('#listingTitle').textContent = 'Post Product to Sell';
      //$('#listingSubmitBtn').innerHTML = '<span class="lf-pub-ico">🚀</span> Publish Product';
      const submitBtn = $('#listingSubmitBtn');
      if (submitBtn) submitBtn.innerHTML = '<span class="lf-pub-ico">🚀</span> Publish Product';
      $('#listingError').hidden = true;
      clearListingPhoto();
      updateListingPreview();
      openDialog('listingDialog');
    } else if (action === 'edit-listing') {
      const i = Number(t.dataset.index);
      const l = state.listings[i];
      if (!l) return;
      const p = state.products.find(x => String(x.id) === String(l.id)) || {};
      const form = $('#listingForm');
      $('#lfEditId').value = String(l.id);
      $('#listingTitle').textContent = 'Edit Stock Details';
      //$('#listingSubmitBtn').textContent = '💾 Save Changes';
      const submitBtn = $('#listingSubmitBtn');
      if (submitBtn) submitBtn.textContent = '💾 Save Changes';
      form.elements.name.value = l.name || '';
      form.elements.category.value = l.category || p.category || 'Electronics';
      form.elements.sellerType.value = p.type || 'Distributor';
      form.elements.qty.value = l.qty || 1;
      form.elements.unit.value = l.unit || 'Units';
      form.elements.price.value = l.price || 1;
      form.elements.moq.value = p.moq || 1;
      form.elements.city.value = l.city || '';
      form.elements.dispatch.value = p.dispatch || '';
      form.elements.description.value = p.description || '';
      $('#listingError').hidden = true;
      const img = l.image || p.image;
      if (img) showListingPhoto(img);
      else clearListingPhoto();
      updateListingPreview();
      openDialog('listingDialog');

    } else if (action === 'pick-photo') {
      e.stopPropagation();
      $('#lfImage').click();
    } else if (action === 'remove-photo') {
      e.stopPropagation();
      clearListingPhoto();
    } else if (action === 'pick-opp-photo') {
      e.stopPropagation();
      $('#ofImage').click();
    } else if (action === 'remove-opp-photo') {
      e.stopPropagation();
      clearOppPhoto();
    } else if (action === 'remove-opp-pdf') {
      e.stopPropagation();
      clearOppPdf();
    } else if (action === 'open-opportunity') {
      const form = $('#opportunityForm');
      form.reset();
      $('#ofEditId').value = '';
      $('#ofSpaceGroup').hidden = true;
      $('#opportunityTitle').textContent = 'Post a partner opportunity';
      // $('#listingSubmitBtn').innerHTML = '<span class="lf-pub-ico">🚀</span> Publish Product';
      const submitBtn = $('#listingSubmitBtn');
      if (submitBtn) submitBtn.innerHTML = '<span class="lf-pub-ico">🚀</span> Publish Product';
      $('#opportunityError').hidden = true;
      clearOppPhoto();
      clearOppMedia();
      openDialog('opportunityDialog');
    } else if (action === 'edit-opportunity') {
      if (!state.auth.loggedIn) {
        promptGuestAuth('Sign in to edit your posted opportunity.');
        return;
      }
      const o = state.opportunities.find(x => x.id === t.dataset.id);
      if (!o) return;
      if (!SU.isOpportunityOwner(o, state.business.name)) {
        toast('You can only edit your own posted opportunities.', true);
        return;
      }
      const form = $('#opportunityForm');
      $('#ofEditId').value = o.id;
      $('#opportunityTitle').textContent = 'Edit My Franchise / Opportunity';
      //$('#listingSubmitBtn').innerHTML = '<span class="lf-pub-ico">💾</span> Save Changes';
      const submitBtn = $('#listingSubmitBtn');
      if (submitBtn) submitBtn.innerHTML = '<span class="lf-pub-ico">💾</span> Save Changes';
      form.elements.kind.value = o.kind || 'franchise';
      form.elements.title.value = o.title || '';
      form.elements.category.value = o.category || 'Food';
      form.elements.city.value = o.city || '';
      form.elements.area.value = o.area || '';
      form.elements.investMin.value = o.investMin || '';
      form.elements.investMax.value = o.investMax || '';
      form.elements.space.value = o.space || '';
      $('#ofSpaceGroup').hidden = o.kind !== 'warehouse';
      form.elements.terms.value = o.terms || '';
      form.elements.description.value = o.description || '';

      // Load image
      if (o.mediaType === 'video' && o.video) showOppVideo(o.video);
      else {
        clearOppVideo();
        if (o.image) showOppPhoto(o.image);
        else clearOppPhoto();
      }
      if (o.pdf) showOppPdf(o.pdf, o.pdfName || 'document.pdf');
      else clearOppPdf();
      // 👇 Load video if exists
      if (o.mediaType === 'video' && o.video) {
        showOppVideo(o.video);
      } else {
        clearOppVideo();
      }

      $('#opportunityError').hidden = true;
      openDialog('opportunityDialog');
    } else if (action === 'toast') toast(t.dataset.message || 'Done');
    else if (action === 'wish') {
      e.stopPropagation();
      const id = String(t.dataset.id);
      state.shortlist[id] = !state.shortlist[id];
      saveSession(); // 👈 PERSIST THE SHORTLIST
      renderProducts();
      renderSaved(); // 👈 always refresh saved view
      updateBadges();
      toast(state.shortlist[id] ? 'Saved to your shortlist' : 'Removed from saved items');
    } else if (action === 'inquiry') {
      closeDialogs();
      const p = findProductById(t.dataset.id);
      if (!p) return;
      const form = $('#inquiryForm');
      form.elements.productId.value = String(p.id);
      form.elements.qty.value = p.moq || 1;
      form.elements.offerPrice.value = '';
      form.elements.message.value = '';
      $('#ifProductLabel').textContent = p.name;
      $('#ifSellerLabel').textContent = p.seller + ' - ' + p.city;
      $('#ifListedPrice').textContent = SU.money(p.price);
      $('#ifMinQty').textContent = p.moq || 1;
      $('#ifAvailQty').textContent = p.qty.toLocaleString('en-IN') + ' ' + p.unit;
      $('#ifQtyHelp').textContent = 'Min. ' + p.moq + ' - ' + p.qty + ' ' + p.unit + ' available';
      const imgEl = $('#ifProductImage');
      if (imgEl) imgEl.src = productPhoto(p);
      $('#inquiryError').hidden = true;
      const cmp = $('#ifPriceCompare');
      if (cmp) cmp.hidden = true;
      updateDealPreviewTotal();
      openDialog('inquiryDialog');
    } else if (action === 'details') {
      const p = findProductById(t.dataset.id);
      if (!p) return;
      const wished = !!state.shortlist[String(p.id)];
      const catLabel = CATEGORY_NAMES[p.category] || p.category;
      const imgSrc = productPhoto(p);
      if (!state.auth.loggedIn) {
        $('#detailsBody').innerHTML = '<div class="detail-art"><span class="category-tag">' + SU.escapeHtml(catLabel) + '</span><img src="' + SU.escapeHtml(imgSrc) + '" alt="' + SU.escapeHtml(p.name) + '"></div><h3>' + SU.escapeHtml(p.name) + '</h3><div class="price-locked"><span>Locked</span><span>Sign in to view wholesale price</span></div><div class="detail-grid"><div class="dg-item"><span>Category</span><b>' + SU.escapeHtml(catLabel) + '</b></div><div class="dg-item"><span>Supplier Type</span><b>' + SU.escapeHtml(p.type) + '</b></div><div class="dg-item"><span>Minimum Order</span><b>' + p.moq + ' ' + p.unit + '</b></div><div class="dg-item"><span>City</span><b>' + SU.escapeHtml(p.city) + '</b></div></div><div class="detail-desc">' + SU.escapeHtml(p.description) + '</div><div class="modal-actions"><button class="btn secondary" type="button" data-action="close-dialog">Close</button><button class="btn enquiry" type="button" data-action="sample-login">Sample User Login</button><button class="btn" type="button" data-action="open-auth" data-mode="login">Login / Sign Up</button></div>';
        openDialog('detailsDialog');
        return;
      }
      const isPaused = p.status === 'Paused';
      const isAlertSet = !!state.restockAlerts[String(p.id)];
      $('#detailsBody').innerHTML = '<div class="detail-art"><span class="category-tag">' + SU.escapeHtml(catLabel) + '</span><img src="' + SU.escapeHtml(imgSrc) + '" alt="' + SU.escapeHtml(p.name) + '">' + (isPaused ? '<span class="unavailable-badge">Currently Unavailable</span>' : '') + '</div><h3>' + SU.escapeHtml(p.name) + '</h3><div class="muted">' + SU.escapeHtml(p.seller) + ' - ' + SU.escapeHtml(p.type) + ' - ' + SU.escapeHtml(p.city) + (p.phone ? ' - ' + SU.escapeHtml(p.phone) : '') + (p.rating ? ' - ' + SU.escapeHtml(p.rating) + ' star' : '') + '</div><div class="detail-badges">' + (isPaused ? '<span class="status red">Out of stock - Temporarily paused</span>' : '') + (p.verified ? '<span class="trust-badge">Verified Supplier</span>' : '<span class="status pending">Verification pending</span>') + (p.gst ? '<span class="trust-badge">GST Invoice</span>' : '') + (p.assure ? '<span class="trust-badge">Buyer Protection</span>' : '') + (p.dispatch ? '<span class="trust-badge">Dispatch: ' + SU.escapeHtml(p.dispatch) + '</span>' : '') + '</div><div class="detail-grid"><div class="dg-item"><span>Price</span><b>' + SU.money(p.price) + ' / ' + SU.singular(p.unit) + '</b></div><div class="dg-item"><span>Available Stock</span><b>' + (isPaused ? 'Unavailable' : (p.qty.toLocaleString('en-IN') + ' ' + p.unit)) + '</b></div><div class="dg-item"><span>Minimum Order</span><b>' + p.moq + ' ' + p.unit + '</b></div><div class="dg-item"><span>Contact</span><b>' + SU.escapeHtml(p.phone || '+91 98220 11223') + '</b></div></div><div class="detail-desc">' + SU.escapeHtml(p.description) + '</div><div class="modal-actions"><button class="btn secondary" type="button" data-action="wish" data-id="' + String(p.id) + '">' + (wished ? 'Saved' : 'Save') + '</button>' + (isPaused ? '<button class="btn notify-btn' + (isAlertSet ? ' active' : '') + '" type="button" data-action="notify-restock" data-id="' + String(p.id) + '">' + (isAlertSet ? 'Will notify you' : 'Notify me when in stock') + '</button>' : '<button class="btn secondary" type="button" data-action="chat-seller" data-id="' + String(p.id) + '">Chat Seller</button><button class="btn enquiry" type="button" data-action="inquiry" data-id="' + String(p.id) + '">Make a Deal</button>') + '</div>';
      openDialog('detailsDialog');
    } else if (action === 'deal-tab') {
      const tab = t.dataset.tab;
      $$('[data-action="deal-tab"]').forEach(b => b.setAttribute('aria-pressed', String(b === t)));
      $('#dealsReceivedPanel').hidden = tab !== 'received';
      $('#dealsSentPanel').hidden = tab !== 'sent';
    } else if (action === 'open-deal') {
      renderDealRoom(t.dataset.id);
      openDialog('dealRoomDialog');
    } else if (action === 'deal-accept') {
      const d = findDeal(t.dataset.id);
      if (!d) return;
      const isRealDeal = /^[0-9a-f]{24}$/i.test(String(d.id)); // 👈 guard
      try {
        if (isRealDeal) {
          const updated = await API.respondDeal(d.id, {
            action: 'accept'
          });
          d.status = updated.status;
          d.history = updated.history;
        } else {
          d.status = 'Accepted';
          d.history.push({
            who: d.direction === 'received' ? 'Seller' : 'Buyer',
            actor: state.business.name,
            price: d.offerPrice,
            text: 'Deal accepted at ' + SU.money(d.offerPrice) + '/unit. Order confirmed!',
            time: 'Just now'
          });
        }
        const isBuyer = d.direction === 'sent';
        const sellerId = isBuyer ? d.sellerId : state.business._id;
        const isValidSeller = sellerId && /^[0-9a-f]{24}$/i.test(String(sellerId));
        const orderPayload = {
          dealId: d.id,
          seller: isValidSeller ? sellerId : undefined,
          sellerName: isBuyer ? d.counterparty : state.business.name,
          productName: d.product,
          productId: d.productId && /^[0-9a-f]{24}$/i.test(String(d.productId)) ? d.productId : undefined,
          qty: d.qty,
          unit: d.unit,
          pricePerUnit: d.offerPrice,
          total: SU.calculateDealTotal(d.qty, d.offerPrice),
          status: 'Confirmed'
        };
        console.log('📦 Sending order payload:', orderPayload);
        const createdOrder = await API.createOrder(orderPayload);
        state.orders.unshift({
          id: createdOrder._id,
          product: d.product,
          business: d.counterparty,
          qty: d.qty + ' ' + d.unit,
          total: createdOrder.total,
          date: 'Just now',
          status: 'Confirmed'
        });
        renderDeals();
        renderDealRoom(d.id);
        renderOrders();
        toast('Deal accepted & Order created!');
      } catch (err) {
        console.error('❌ Order creation failed:', err);
        d.status = 'Accepted';
        d.history.push({
          who: d.direction === 'received' ? 'Seller' : 'Buyer',
          actor: state.business.name,
          price: d.offerPrice,
          text: 'Deal accepted at ' + SU.money(d.offerPrice) + '/unit. Order confirmed!',
          time: 'Just now'
        });
        state.orders.unshift({
          id: 'NET-' + (10082 + state.orders.length),
          product: d.product,
          business: d.counterparty,
          qty: d.qty + ' ' + d.unit,
          total: SU.calculateDealTotal(d.qty, d.offerPrice),
          date: 'Today',
          status: 'Confirmed'
        });
        renderDeals();
        renderDealRoom(d.id);
        renderOrders();
        toast('Deal accepted locally (seed data).');
      }
    } else if (action === 'deal-close') {
      const d = findDeal(t.dataset.id);
      if (!d) return;
      const act = d.direction === 'received' ? 'decline' : 'cancel';
      const isRealDeal = /^[0-9a-f]{24}$/i.test(String(d.id)); // 👈 guard
      try {
        if (isRealDeal) {
          const updated = await API.respondDeal(d.id, {
            action: act
          });
          d.status = updated.status;
          d.history = updated.history;
        } else {
          throw new Error('seed');
        }
      } catch (_) {
        d.status = d.direction === 'received' ? 'Declined' : 'Cancelled';
        d.history.push({
          who: d.direction === 'received' ? 'Seller' : 'Buyer',
          actor: state.business.name,
          text: 'Deal marked ' + d.status.toLowerCase() + '.',
          time: 'Just now'
        });
      }
      renderDeals();
      renderDealRoom(d.id);
      toast('Deal closed.');
    } else if (action === 'mark-delivered') {
      const idx = Number(t.dataset.index);
      const o = state.orders[idx];
      if (!o) return;

      const isDbOrder = /^[0-9a-f]{24}$/i.test(o.id);

      if (isDbOrder) {
        try {
          await API.updateOrderStatus(o.id, 'Delivered');
          o.status = 'Delivered';
          renderOrders();
          toast('Order marked as Delivered!');
          sendUserEmailNotification('Order Delivered (' + o.id.slice(-6) + ')', 'Order for "' + o.product + '" has been marked Delivered.');
        } catch (err) {
          toast('Could not update order: ' + err.message);
        }
      } else {
        // Local/Seed order
        o.status = 'Delivered';
        renderOrders();
        toast('Order marked as Delivered (locally).');
      }
    } else if (action === 'toggle-listing') {
      const i = Number(t.dataset.index);
      const listing = state.listings[i];
      if (!listing) return;

      const isServer = listing.fromServer || /^[0-9a-f]{24}$/i.test(String(listing.id));

      if (!isServer) {
        // Local/seed product — toggle locally
        listing.status = listing.status === 'Paused' ? 'Published' : 'Paused';
        const prod = state.products.find(x => String(x.id) === String(listing.id));
        if (prod) prod.status = listing.status;
        renderListings();
        renderProducts();
        renderSaved();

        // Show individual notification with Undo
        const msg = '"' + listing.name + '" is now ' + listing.status + '.';
        showStockNotice(msg, listing.status === 'Paused', false);
        return;
      }

      // Server product — call backend
      try {
        const updated = await API.toggleProduct(listing.id);
        const newStatus = updated.status || (listing.status === 'Paused' ? 'Published' : 'Paused');

        // Store old status for undo
        const oldStatus = listing.status;
        listing.status = newStatus;
        const prod = state.products.find(x => String(x.id) === String(listing.id));
        if (prod) prod.status = newStatus;

        renderListings();
        renderProducts();
        renderSaved();

        // Show individual notification with Undo
        const msg = '"' + listing.name + '" is now ' + newStatus + '.';
        showStockNotice(msg, newStatus === 'Paused', true, function () {
          // Undo: revert to old status
          API.toggleProduct(listing.id).then(function () {
            listing.status = oldStatus;
            if (prod) prod.status = oldStatus;
            renderListings();
            renderProducts();
            renderSaved();
            showStockNotice('Restored "' + listing.name + '" to ' + oldStatus + '.', false, false);
          }).catch(function (err) {
            toast('Could not undo: ' + err.message);
          });
        });

        sendUserEmailNotification('Stock Status Updated: ' + listing.name, msg);
      } catch (err) {
        toast('Could not update: ' + err.message);
      }
    } else if (action === 'toggle-listing') {
      const i = Number(t.dataset.index);
      const listing = state.listings[i];
      if (!listing) return;

      const isServer = listing.fromServer || /^[0-9a-f]{24}$/i.test(String(listing.id));

      if (!isServer) {
        // Local/seed product — toggle locally
        listing.status = listing.status === 'Paused' ? 'Published' : 'Paused';
        const prod = state.products.find(x => String(x.id) === String(listing.id));
        if (prod) prod.status = listing.status;
        renderListings();
        renderProducts();
        renderSaved();

        // Show individual notification with Undo
        const msg = '"' + listing.name + '" is now ' + listing.status + '.';
        showStockNotice(msg, listing.status === 'Paused', false);
        return;
      }

      // Server product — call backend
      try {
        const updated = await API.toggleProduct(listing.id);
        const newStatus = updated.status || (listing.status === 'Paused' ? 'Published' : 'Paused');

        // Store old status for undo
        const oldStatus = listing.status;
        listing.status = newStatus;
        const prod = state.products.find(x => String(x.id) === String(listing.id));
        if (prod) prod.status = newStatus;

        renderListings();
        renderProducts();
        renderSaved();

        // Show individual notification with Undo
        const msg = '"' + listing.name + '" is now ' + newStatus + '.';
        showStockNotice(msg, newStatus === 'Paused', true, function () {
          // Undo: revert to old status
          API.toggleProduct(listing.id).then(function () {
            listing.status = oldStatus;
            if (prod) prod.status = oldStatus;
            renderListings();
            renderProducts();
            renderSaved();
            showStockNotice('Restored "' + listing.name + '" to ' + oldStatus + '.', false, false);
          }).catch(function (err) {
            toast('Could not undo: ' + err.message);
          });
        });

        sendUserEmailNotification('Stock Status Updated: ' + listing.name, msg);
      } catch (err) {
        toast('Could not update: ' + err.message);
      }
    } else if (action === 'remove-listing') {
      const i = Number(t.dataset.index);
      const removed = state.listings[i];
      if (!removed) return;

      const isServer = removed.fromServer || /^[0-9a-f]{24}$/i.test(String(removed.id));

      if (!isServer) {
        // Local/seed product — remove locally
        state.listings.splice(i, 1);
        const pIdx = state.products.findIndex(x => String(x.id) === String(removed.id));
        if (pIdx !== -1) state.products.splice(pIdx, 1);
        // delete state.shortlist[String(removed.id)];
        //delete state.restockAlerts[String(removed.id)];
        delete state.shortlist[String(removed.id)];
        delete state.restockAlerts[String(removed.id)];
        saveSession();
        renderListings();
        renderProducts();
        renderSaved();
        renderVerification();

        // Show individual notification with Undo
        const msg = 'Removed "' + removed.name + '" from My Stock.';
        showStockNotice(msg, true, true, function () {
          // Undo: restore locally
          state.listings.splice(i, 0, removed);
          if (pIdx !== -1) state.products.splice(pIdx, 0, removed);
          renderListings();
          renderProducts();
          renderSaved();
          renderVerification();
          showStockNotice('Restored "' + removed.name + '" back to My Stock!', false, false);
        });
        return;
      }

      // Server product — delete from backend
      try {
        await API.deleteProduct(removed.id);
        state.listings.splice(i, 1);
        const pIdx = state.products.findIndex(x => String(x.id) === String(removed.id));
        const removedProd = pIdx !== -1 ? state.products.splice(pIdx, 1)[0] : null;
        delete state.shortlist[String(removed.id)];
        delete state.restockAlerts[String(removed.id)];
        renderListings();
        renderProducts();
        renderSaved();
        renderVerification();

        // Show individual notification with Undo
        const msg = 'Removed "' + removed.name + '" from My Stock & Marketplace.';
        showStockNotice(msg, true, true, function () {
          // Undo: re-create on server
          API.createProduct({
            name: removed.name,
            category: removed.category,
            city: removed.city,
            qty: removed.qty,
            unit: removed.unit,
            price: removed.price,
            moq: (removedProd && removedProd.moq) || 1,
            type: (removedProd && removedProd.type) || 'Distributor',
            description: (removedProd && removedProd.description) || '',
            image: removed.image || ''
          }).then(function (re) {
            const newId = re._id;
            removed.id = newId;
            removed.fromServer = true;
            if (removedProd) removedProd.id = newId;
            state.listings.splice(i, 0, removed);
            if (removedProd) state.products.splice(pIdx, 0, removedProd);
            renderListings();
            renderProducts();
            renderVerification();
            showStockNotice('Restored "' + removed.name + '" back to My Stock!', false, false);
          }).catch(function (err) {
            toast('Could not restore: ' + err.message);
          });
        });

        sendUserEmailNotification('Stock Removed: ' + removed.name, msg);
      } catch (err) {
        toast('Could not remove: ' + err.message);
      }
    }
    //else if (action === 'dismiss-stock-notice') { const box = $('#stockNotice'); if (box) box.hidden = true; clearTimeout(stockNoticeTimer); stockNoticeLog = []; }
    else if (action === 'notify-restock') {
      const id = String(t.dataset.id);
      const p = state.products.find(x => String(x.id) === id);
      if (!p) return;
      state.restockAlerts[id] = !state.restockAlerts[id];
      renderProducts();
      if ($('#page-saved').classList.contains('active')) renderSaved();
      renderListings();
      if ($('#detailsDialog').open) {
        t.classList.toggle('active', state.restockAlerts[id]);
        t.textContent = state.restockAlerts[id] ? "Will notify you" : 'Notify me when in stock';
      }
      toast(state.restockAlerts[id] ? ("We will notify you when \"" + p.name + "\" is back in stock!") : ('Stock alert removed for "' + p.name + '".'));
    } else if (action === 'download-brochure') {
      const o = state.opportunities.find(x => x.id === t.dataset.id);
      if (!o) return;
      const safeName = String(o.title || 'Franchise').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '');

      // 👇 If the owner uploaded a real PDF, download THAT
      if (o.pdf) {
        const link = document.createElement('a');
        link.href = o.pdf;
        link.download = (o.pdfName || (safeName + '-Brochure.pdf'));
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast('Downloading your uploaded brochure (PDF)');
        return;
      }

      // Fallback: generate a PDF from the opportunity data
      const pdfBytes = SU.buildFranchiseBrochurePdf(o);
      const blob = new Blob([pdfBytes], {
        type: 'application/pdf'
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = safeName + '-Brochure.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
      toast('Downloading ' + o.title + ' brochure (PDF)');
    } else if (action === 'apply') {
      const o = state.opportunities.find(x => x.id === t.dataset.id);
      if (!o) return;
      if (!state.auth.loggedIn) {
        promptGuestAuth('Please sign up or log in to apply for this opportunity.', 'signup');
        return;
      }
      const form = $('#applyForm');
      form.elements.oppId.value = o.id;
      form.elements.oppTitle.value = o.title;
      // 👇 pre-fill from your profile
      if (form.elements.name) form.elements.name.value = state.business.owner || '';
      if (form.elements.business) form.elements.business.value = state.business.name || '';
      if (form.elements.city) form.elements.city.value = state.business.city || '';
      if (form.elements.phone) form.elements.phone.value = state.business.phone || '';
      if (form.elements.email) form.elements.email.value = state.business.email || '';
      $('#applyError').hidden = true;
      openDialog('applyDialog');
    } else if (action === 'view-franchise') {
      const o = state.opportunities.find(x => x.id === t.dataset.id);
      if (!o) return;

      //$('#fdImage').src = o.image || 'assets/cat-all.jpg';
      const fdImg = $('#fdImage'),
        fdVid = $('#fdVideo');
      if (o.mediaType === 'video' && o.video) {
        if (fdVid) {
          fdVid.src = o.video;
          fdVid.hidden = false;
        }
        if (fdImg) fdImg.hidden = true;
      } else {
        if (fdImg) {
          fdImg.src = o.image || 'assets/cat-all.jpg';
          fdImg.hidden = false;
        }
        if (fdVid) {
          fdVid.src = '';
          fdVid.hidden = true;
        }
      }
      $('#fdTitle').textContent = o.title;
      $('#fdCompany').textContent = 'by ' + o.company + (o.area ? ' · ' + o.area : '');
      $('#fdInvest').textContent = o.investMax > 0 ? '₹' + o.investMin + '-' + o.investMax + ' L' : 'Contact';
      $('#fdSpace').textContent = o.space ? o.space + ' sq ft' : 'Flexible';
      $('#fdCity').textContent = o.city;
      $('#fdTerms').textContent = o.terms || 'See details';
      $('#fdDesc').textContent = o.description || 'No description provided.';
      $('#fdBrochureBtn').dataset.id = o.id;
      $('#fdApplyBtn').dataset.id = o.id;

      openDialog('franchiseDetailsDialog');
    } else if (action === 'applicant') {
      const a = state.applicants.find(x => x.id === t.dataset.id);
      if (!a) return;
      const newStatus = t.dataset.status;
      const isReal = /^[0-9a-f]{24}$/i.test(String(a.id));
      if (isReal) {
        API.updateApplicationStatus(a.id, newStatus).then(() => {
          a.status = newStatus;
          renderMyOpportunities();
          toast('Applicant marked ' + newStatus);
        }).catch(err => toast('Could not update: ' + err.message));
      } else {
        a.status = newStatus;
        renderMyOpportunities();
        toast('Applicant marked ' + newStatus + ' (locally).');
      }
    } else if (action === 'toggle-post') {
      const o = state.opportunities.find(x => x.id === t.dataset.id);
      if (!o) return;
      if (!state.auth.loggedIn || !SU.isOpportunityOwner(o, state.business.name)) {
        toast('Only the owner can change status.', true);
        return;
      }
      const isReal = /^[0-9a-f]{24}$/i.test(o.id);
      if (isReal) {
        API.toggleOpportunity(o.id).then(res => {
          o.status = res.status;
          renderMyOpportunities();
          renderOpportunities();
          toast('Status changed to ' + o.status);
        }).catch(err => {
          toast('Could not update: ' + err.message);
        });
      } else {
        o.status = o.status === 'Closed' ? 'Open' : 'Closed';
        renderMyOpportunities();
        toast('Status changed locally.');
      }
    } else if (action === 'opp-view') {
      oppView = t.dataset.view;
      $$('[data-action="opp-view"]').forEach(b => b.setAttribute('aria-pressed', String(b === t)));
      const mine = oppView === 'mine';
      $('#oppBrowse').hidden = mine;
      $('#oppMine').hidden = !mine;
      if (!mine) {
        renderOpportunities();
      } else {
        renderMyOpportunities();
        if (typeof loadMyApplicants === 'function') {
          loadMyApplicants();
          loadMyApplications();
        }
      }
    } else if (action === 'wf-tab') {
      wfView = t.dataset.wfview;
      $$('.wf-tab').forEach(b => {
        const isActive = b.dataset.wfview === wfView;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });
      renderWelcomeFranchiseCards();
    } else if (action === 'opp-reset') {
      if ($('#oppSearch')) $('#oppSearch').value = '';
      if ($('#oppCity')) $('#oppCity').value = '';
      oppCategory = 'All';
      renderOppCatRail();
      renderOpportunities();
    } else if (action === 'opp-cat') {
      oppCategory = t.dataset.cat;
      renderOppCatRail();
      renderOpportunities();
    } else if (action === 'opp-cat') {
      oppCategory = t.dataset.cat;
      renderOppCatRail();
      renderOpportunities();
    } else if (action === 'simulate-applicant') {
      const names = ['Neha Patil', 'Arjun Mehta', 'Priya Deshmukh', 'Vikram Singh'];
      const biz = ['Patil Logistics', 'Mehta Distributors', 'Deshmukh Warehousing', 'Singh Retail'];
      const i = state.applicants.length % names.length;
      const o = state.opportunities.find(x => x.company === state.business.name) || state.opportunities[0];
      state.applicants.unshift({
        id: 'APP-' + String(state.applicants.length + 1).padStart(2, '0'),
        applicant: names[i],
        business: biz[i],
        for: o ? o.title : 'Opportunity',
        phone: '98' + Math.floor(10000000 + Math.random() * 89999999),
        email: 'demo' + i + '@example.com',
        message: 'Interested in this opportunity. Please share details.',
        status: 'New',
        date: 'Just now'
      });
      renderMyOpportunities();
      toast('Demo applicant added');
    }
  });

  /* ================= DEAL COUNTER (with local fallback) ================= */
  document.addEventListener('submit', async function (e) {
    if (e.target.id !== 'dealCounterForm') return;
    e.preventDefault();
    const d = findDeal(e.target.dataset.dealId);
    if (!d) return;
    const f = new FormData(e.target);
    const price = Number(f.get('price'));
    const note = String(f.get('note') || '').trim();
    const who = d.direction === 'received' ? 'Seller' : 'Buyer';
    const isRealDeal = /^[0-9a-f]{24}$/i.test(String(d.id)); // 👈 NEW LINE
    try {
      if (isRealDeal) { // 👈 NEW GUARD
        const updated = await API.respondDeal(d.id, {
          action: 'counter',
          price: price,
          note: note
        });
        d.offerPrice = updated.offerPrice;
        d.status = updated.status;
        d.history = updated.history;
      } else {
        throw new Error('seed'); // 👈 force fallback
      }
      renderDeals();
      renderDealRoom(d.id);
      toast('Counter offer sent!');
    } catch (err) {
      d.offerPrice = price;
      d.status = 'Countered';
      d.history.push({
        who: who,
        actor: state.business.name,
        price: price,
        text: note || ('Counter offer: ' + SU.money(price) + '/unit'),
        time: 'Just now'
      });
      renderDeals();
      renderDealRoom(d.id);
      toast('Counter offer saved locally.');
    }
  });

  /* ================= PHOTO UPLOAD ================= */
  let uploadedListingImage = '';
  let uploadedOppImage = '';
  let uploadedOppVideo = '';
  let uploadedOppPdf = '';
  let uploadedOppPdfName = '';
  let currentMediaType = 'image';

  function clearOppVideo() {
    uploadedOppVideo = '';
    const input = $('#ofVideo');
    if (input) input.value = '';
    const preview = $('#ofVideoPreview');
    const previewBox = $('#ofVideoPreviewBox');
    const placeholder = $('#ofVideoPlaceholder');
    if (preview) preview.src = '';
    if (previewBox) previewBox.hidden = true;
    if (placeholder) placeholder.hidden = false;
  }

  function showOppVideo(dataUrl) {
    uploadedOppVideo = dataUrl;
    currentMediaType = 'video';
    const preview = $('#ofVideoPreview');
    const previewBox = $('#ofVideoPreviewBox');
    const placeholder = $('#ofVideoPlaceholder');
    if (preview) preview.src = dataUrl;
    if (previewBox) previewBox.hidden = false;
    if (placeholder) placeholder.hidden = true;
    $$('.opp-media-btn').forEach(b => b.classList.remove('active'));
    const videoBtn = $('#ofMediaVideoBtn');
    if (videoBtn) videoBtn.classList.add('active');
    $('#ofImageUploadArea').hidden = true;
    $('#ofVideoUploadArea').hidden = false;
  }

  function clearOppPdf() {
    uploadedOppPdf = '';
    uploadedOppPdfName = '';
    const input = $('#ofPdf');
    if (input) input.value = '';
    const box = $('#ofPdfPreviewBox');
    const ph = $('#ofPdfPlaceholder');
    if (box) box.hidden = true;
    if (ph) ph.hidden = false;
  }

  function showOppPdf(dataUrl, fileName) {
    uploadedOppPdf = dataUrl;
    uploadedOppPdfName = fileName || 'document.pdf';
    const nameEl = $('#ofPdfName');
    if (nameEl) nameEl.textContent = uploadedOppPdfName;
    const box = $('#ofPdfPreviewBox');
    const ph = $('#ofPdfPlaceholder');
    if (box) box.hidden = false;
    if (ph) ph.hidden = true;
  }

  function wirePdfUploader(dropzoneEl, inputEl, errorEl) {
    if (!dropzoneEl || !inputEl) return;

    function handleFile(file) {
      if (file.type !== 'application/pdf') {
        if (errorEl) {
          errorEl.textContent = 'Please pick a PDF file.';
          errorEl.hidden = false;
        }
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        if (errorEl) {
          errorEl.textContent = 'PDF too large (max 5 MB).';
          errorEl.hidden = false;
        }
        return;
      }
      if (errorEl) errorEl.hidden = true;
      const reader = new FileReader();
      reader.onload = function () {
        showOppPdf(reader.result, file.name);
        toast('PDF attached: ' + file.name);
      };
      reader.readAsDataURL(file);
    }
    dropzoneEl.addEventListener('click', function (e) {
      if (!e.target.closest('button')) inputEl.click();
    });
    dropzoneEl.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropzoneEl.classList.add('dragover');
    });
    dropzoneEl.addEventListener('dragleave', function () {
      dropzoneEl.classList.remove('dragover');
    });
    dropzoneEl.addEventListener('drop', function (e) {
      e.preventDefault();
      dropzoneEl.classList.remove('dragover');
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleFile(f);
    });
    inputEl.addEventListener('change', function () {
      const f = inputEl.files && inputEl.files[0];
      if (f) handleFile(f);
    });
  }

  function clearOppMedia() {
    clearOppPhoto();
    clearOppVideo();
    clearOppPdf();
    currentMediaType = 'image';
    $$('.opp-media-btn').forEach(b => b.classList.remove('active'));
    const imgBtn = $('#ofMediaImageBtn');
    if (imgBtn) imgBtn.classList.add('active');
    $('#ofImageUploadArea').hidden = false;
    $('#ofVideoUploadArea').hidden = true;
  }

  function wireVideoUploader(dropzoneEl, inputEl, errorEl, onShow, toastMsg) {
    if (!dropzoneEl || !inputEl) return;

    function handleFile(file) {
      if (!file.type.startsWith('video/')) {
        if (errorEl) {
          errorEl.textContent = 'Please pick a video file (MP4/WEBM).';
          errorEl.hidden = false;
        }
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        if (errorEl) {
          errorEl.textContent = 'Video too large (max 5 MB).';
          errorEl.hidden = false;
        }
        return;
      }
      if (errorEl) errorEl.hidden = true;
      const reader = new FileReader();
      reader.onload = function () {
        onShow(reader.result);
        toast(toastMsg);
      };
      reader.readAsDataURL(file);
    }
    dropzoneEl.addEventListener('click', function (e) {
      if (!e.target.closest('button')) inputEl.click();
    });
    dropzoneEl.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropzoneEl.classList.add('dragover');
    });
    dropzoneEl.addEventListener('dragleave', function () {
      dropzoneEl.classList.remove('dragover');
    });
    dropzoneEl.addEventListener('drop', function (e) {
      e.preventDefault();
      dropzoneEl.classList.remove('dragover');
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleFile(f);
    });
    inputEl.addEventListener('change', function () {
      const f = inputEl.files && inputEl.files[0];
      if (f) handleFile(f);
    });
  }

  function clearListingPhoto() {
    uploadedListingImage = '';
    const input = $('#lfImage');
    if (input) input.value = '';
    $('#lfPreviewImg').src = '';
    $('#lfPreviewBox').hidden = true;
    $('#lfPlaceholder').hidden = false;
  }

  function showListingPhoto(dataUrl) {
    uploadedListingImage = dataUrl;
    $('#lfPreviewImg').src = dataUrl;
    $('#lfPreviewBox').hidden = false;
    $('#lfPlaceholder').hidden = true;
  }

  function clearOppPhoto() {
    uploadedOppImage = '';
    const input = $('#ofImage');
    if (input) input.value = '';
    const previewImg = $('#ofPreviewImg');
    const previewBox = $('#ofPreviewBox');
    const placeholder = $('#ofPlaceholder');
    if (previewImg) previewImg.src = '';
    if (previewBox) previewBox.hidden = true;
    if (placeholder) placeholder.hidden = false;
  }

  function showOppPhoto(dataUrl) {
    uploadedOppImage = dataUrl;
    const previewImg = $('#ofPreviewImg');
    const previewBox = $('#ofPreviewBox');
    const placeholder = $('#ofPlaceholder');
    if (previewImg) previewImg.src = dataUrl;
    if (previewBox) previewBox.hidden = false;
    if (placeholder) placeholder.hidden = true;
  }

  function compressImageToDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = function () {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onload = function () {
        const maxDim = 700;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        try {
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          callback(canvas.toDataURL('image/jpeg', 0.72));
        } catch (_) {
          callback(rawUrl);
        }
      };
      img.onerror = function () {
        callback(rawUrl);
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  }

  function wirePhotoUploader(dropzoneEl, inputEl, errorEl, onShow, toastMsg) {
    if (!dropzoneEl || !inputEl) return;

    function handleFile(file) {
      const err = SU.validateImageFile(file);
      if (err) {
        if (errorEl) {
          errorEl.textContent = err;
          errorEl.hidden = false;
        }
        return;
      }
      if (errorEl) errorEl.hidden = true;
      compressImageToDataUrl(file, function (dataUrl) {
        onShow(dataUrl);
        toast(toastMsg);
      });
    }
    dropzoneEl.addEventListener('click', function (e) {
      if (!e.target.closest('button')) inputEl.click();
    });
    dropzoneEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        inputEl.click();
      }
    });
    dropzoneEl.addEventListener('dragover', function (e) {
      e.preventDefault();
      dropzoneEl.classList.add('dragover');
    });
    dropzoneEl.addEventListener('dragleave', function () {
      dropzoneEl.classList.remove('dragover');
    });
    dropzoneEl.addEventListener('drop', function (e) {
      e.preventDefault();
      dropzoneEl.classList.remove('dragover');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });
    inputEl.addEventListener('change', function () {
      const file = inputEl.files && inputEl.files[0];
      if (file) handleFile(file);
    });
  }
  wirePhotoUploader($('#lfDropzone'), $('#lfImage'), $('#listingError'), showListingPhoto, 'Product photo attached');
  wirePhotoUploader($('#ofDropzone'), $('#ofImage'), $('#opportunityError'), showOppPhoto, 'Opportunity poster attached');
  wireVideoUploader($('#ofVideoDropzone'), $('#ofVideo'), $('#opportunityError'), showOppVideo, 'Opportunity video attached');
  wirePdfUploader($('#ofPdfDropzone'), $('#ofPdf'), $('#opportunityError'));
  // Media toggle: Image vs Video
  const mediaImageBtn = $('#ofMediaImageBtn');
  const mediaVideoBtn = $('#ofMediaVideoBtn');
  if (mediaImageBtn) {
    mediaImageBtn.addEventListener('click', function () {
      currentMediaType = 'image';
      $$('.opp-media-btn').forEach(b => b.classList.remove('active'));
      mediaImageBtn.classList.add('active');
      $('#ofImageUploadArea').hidden = false;
      $('#ofVideoUploadArea').hidden = true;
    });
  }
  if (mediaVideoBtn) {
    mediaVideoBtn.addEventListener('click', function () {
      currentMediaType = 'video';
      $$('.opp-media-btn').forEach(b => b.classList.remove('active'));
      mediaVideoBtn.classList.add('active');
      $('#ofImageUploadArea').hidden = true;
      $('#ofVideoUploadArea').hidden = false;
    });
  }
  // ===== LIVE LISTING PREVIEW =====
  // ===== LIVE LISTING PREVIEW =====
  function updateListingPreview() {
    const form = $('#listingForm');
    if (!form) return;
    const g = (n) => (form.elements[n] ? form.elements[n].value : '');
    $('#pvName').textContent = g('name') || 'Your product name';
    $('#pvCat').textContent = g('category') || 'Category';
    $('#pvType').textContent = g('sellerType') || 'Distributor';
    $('#pvCity').textContent = g('city') || '—';
    $('#pvUnit').textContent = '/ ' + (g('unit') || 'unit');
    const pr = Number(g('price') || 0);
    $('#pvPrice').textContent = pr ? '₹' + pr.toLocaleString('en-IN') : '₹0';
    $('#pvMoq').textContent = 'Min. order: ' + (g('moq') || '—') + ' ' + (g('unit') || 'Units');
    const img = uploadedListingImage || SU.categoryFallbackImage(g('category'));
    $('#pvImg').src = img;
    $('#pvSeller').textContent = state.business.name || 'Your Business';
    // completeness meter
    const req = ['name', 'category', 'price', 'qty', 'city'];
    const done = req.filter(n => (g(n) || '').trim() !== '').length;
    const pct = Math.round((done / req.length) * 100);
    $('#pvPct').textContent = pct + '%';
    $('#pvBar').style.width = pct + '%';
  }
  $('#listingForm').addEventListener('input', updateListingPreview);
  $('#listingForm').addEventListener('change', updateListingPreview);
  /* ================= LISTING FORM (SELL STOCK) ================= */
  $('#listingForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!state.auth.loggedIn) {
      toast('Please log in to sell stock.');
      openDialog('authDialog');
      return;
    }
    const f = new FormData(e.target);
    const editId = f.get('editId') ? String(f.get('editId')).trim() : '';
    const data = {
      name: String(f.get('name') || '').trim(),
      category: f.get('category'),
      type: f.get('sellerType') || 'Distributor',
      city: String(f.get('city') || '').trim(),
      qty: Number(f.get('qty')),
      unit: f.get('unit'),
      price: Number(f.get('price')),
      moq: Number(f.get('moq') || 1),
      dispatch: String(f.get('dispatch') || '').trim(),
      description: String(f.get('description') || '').trim(),
      image: uploadedListingImage || ''
    };
    const errs = SU.validateListing(data);
    const errEl = $('#listingError');
    if (errs.length) {
      errEl.textContent = errs.join(' ');
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    const btn = $('#listingSubmitBtn'); // 👈 FIXED: use the ID, not querySelector
    const oldText = btn ? btn.textContent : 'Publish Product';
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Publishing...';

    }
    try {
      if (editId) {
        const updated = await API.updateProduct(editId, data);
        const realId = updated._id || editId;
        const idx = state.products.findIndex(p => String(p.id) === String(realId));
        if (idx !== -1) Object.assign(state.products[idx], updated, {
          id: realId
        });
        const lIdx = state.listings.findIndex(l => String(l.id) === String(realId));
        if (lIdx !== -1) Object.assign(state.listings[lIdx], updated, {
          id: realId
        });
        toast('Updated "' + data.name + '"!');
      } else {
        const created = await API.createProduct(data);
        const newProd = {
          id: created._id,
          name: created.name,
          category: created.category,
          seller: state.business.name,
          sellerEmail: state.business.email || '',
          sellerId: created.seller || '',
          type: created.type,
          city: created.city,
          qty: created.qty,
          unit: created.unit,
          price: created.price,
          moq: created.moq,
          image: created.image || uploadedListingImage || SU.categoryFallbackImage(data.category),
          verified: false,
          gst: true,
          assure: false,
          rating: 'New',
          years: 'Active seller',
          dispatch: created.dispatch || '1-2 days',
          description: created.description || '',
          isCustom: true,
          fromServer: true,
          status: 'Published'
        };
        state.products.unshift(newProd);
        state.listings.unshift({
          id: newProd.id,
          name: newProd.name,
          category: newProd.category,
          city: newProd.city,
          qty: newProd.qty,
          unit: newProd.unit,
          price: newProd.price,
          image: newProd.image,
          status: 'Published',
          sellerEmail: newProd.sellerEmail,
          date: new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }),
          fromServer: true
        });
        toast('Published "' + data.name + '" to marketplace!');
      }
      renderProducts();
      renderListings();
      renderVerification();
      e.target.reset();
      $('#lfEditId').value = '';
      clearListingPhoto();
      closeDialogs();
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = oldText;
      }
    }
  });

  /* ================= MAKE A DEAL FORM (with qty validation) ================= */
  $('#inquiryForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!state.auth.loggedIn) {
      toast('Please log in first.');
      return;
    }
    const f = new FormData(e.target);
    const p = findProductById(f.get('productId'));
    if (!p) return;
    const qty = Number(f.get('qty'));
    const errEl = $('#inquiryError');
    if (p.qty && qty > p.qty) {
      errEl.textContent = 'Only ' + p.qty + ' ' + p.unit + ' available - reduce quantity.';
      errEl.hidden = false;
      return;
    }
    if (p.moq && qty < p.moq) {
      errEl.textContent = 'Minimum order is ' + p.moq + ' ' + p.unit + '.';
      errEl.hidden = false;
      return;
    }
    const data = {
      productId: String(p.id),
      productName: p.name,
      seller: p.sellerId || '',
      sellerName: p.seller,
      qty: qty,
      unit: p.unit,
      listedPrice: p.price,
      offerPrice: Number(f.get('offerPrice') || p.price),
      message: String(f.get('message') || '').trim()
    };
    if (!data.seller) {
      const newDeal = {
        id: 'DEAL-' + (2402 + state.sent.length),
        direction: 'sent',
        productId: p.id,
        product: p.name,
        counterparty: p.seller,
        qty: data.qty,
        unit: p.unit,
        listedPrice: p.price,
        offerPrice: data.offerPrice,
        date: 'Just now',
        status: 'New',
        history: [{
          who: 'Buyer',
          actor: state.business.name,
          price: data.offerPrice,
          text: data.message || ('Interested in ' + data.qty + ' ' + p.unit + ' at ' + SU.money(data.offerPrice) + '/unit.'),
          time: 'Just now'
        }]
      };
      state.sent.unshift(newDeal);
      renderDeals();
      e.target.reset();
      closeDialogs();
      toast('Deal offer saved locally (seed product).');
      return;
    }
    try {
      const created = await API.createDeal(data);
      state.sent.unshift({
        id: created._id,
        direction: 'sent',
        productId: p.id,
        product: p.name,
        counterparty: p.seller,
        qty: data.qty,
        unit: p.unit,
        listedPrice: p.price,
        offerPrice: data.offerPrice,
        date: 'Just now',
        status: 'New',
        history: created.history
      });
      renderDeals();
      e.target.reset();
      closeDialogs();
      toast('Deal offer sent to ' + p.seller + '!');
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    }
  });

  /* ================= OPPORTUNITY / APPLY / AUTH / CHAT / PROFILE FORMS ================= */
  // Smart conditional: show warehouse space only when "warehouse" is selected

  /*$$('.opp-type-card').forEach(function (card) {
    card.addEventListener('click', function () {
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
      $('#ofSpaceGroup').hidden = radio.value !== 'warehouse';
    });
  });

  // Character counter for description
  const oppDesc = document.querySelector('[name="description"]');
  if (oppDesc) {
    oppDesc.addEventListener('input', function () {
      const counter = $('#oppDescCount');
      if (counter) counter.textContent = this.value.length;
    });
  }
    $('#opportunityForm').addEventListener('submit', function*/
  const oppTypeCards = $$('.opp-type-card');
  if (oppTypeCards.length) {
    oppTypeCards.forEach(function (card) {
      card.addEventListener('click', function () {
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        const spaceGroup = $('#ofSpaceGroup');
        if (spaceGroup) spaceGroup.hidden = radio.value !== 'warehouse';
      });
    });
  }
  const ib = $('#ofMediaImageBtn'),
    vb = $('#ofMediaVideoBtn');
  if (ib) ib.addEventListener('click', () => {
    currentMediaType = 'image';
    $$('.opp-media-btn').forEach(b => b.classList.remove('active'));
    ib.classList.add('active');
    $('#ofImageUploadArea').hidden = false;
    $('#ofVideoUploadArea').hidden = true;
  });
  if (vb) vb.addEventListener('click', () => {
    currentMediaType = 'video';
    $$('.opp-media-btn').forEach(b => b.classList.remove('active'));
    vb.classList.add('active');
    $('#ofImageUploadArea').hidden = true;
    $('#ofVideoUploadArea').hidden = false;
  });
  // Character counter for description
  const oppDesc = document.querySelector('[name="description"]');
  if (oppDesc) {
    oppDesc.addEventListener('input', function () {
      const counter = $('#oppDescCount');
      if (counter) counter.textContent = this.value.length;
    });
  }

  // Opportunity form submit
  // Opportunity form submit (WIRED TO BACKEND)
  // Opportunity form submit (WIRED TO BACKEND)
  const oppForm = $('#opportunityForm');
  if (oppForm) oppForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const editId = String(f.get('editId') || '').trim();
    const data = {
      kind: f.get('kind'),
      title: f.get('title'),
      category: f.get('category'),
      city: f.get('city'),
      area: f.get('area'),
      investMin: Number(f.get('investMin') || 0),
      investMax: Number(f.get('investMax') || 0),
      space: Number(f.get('space') || 0),
      terms: f.get('terms'),
      description: f.get('description')
    };

    const errs = SU.validateOpportunity(data);
    const errEl = $('#opportunityError');
    if (errs.length) {
      errEl.textContent = errs.join(' ');
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    const oppImage = uploadedOppImage || (data.kind === 'franchise' ? SU.categoryFallbackImage(data.category) : (data.kind === 'distributor' ? 'assets/cat-delivery.jpg' : 'assets/cat-all.jpg'));
    data.image = oppImage;
    data.video = uploadedOppVideo || ''; // 👈 NEW
    data.mediaType = currentMediaType;
    data.pdf = uploadedOppPdf || ''; // 👈 NEW
    data.pdfName = uploadedOppPdfName || '';

    try {
      if (editId) {
        // UPDATE EXISTING via backend
        const updated = await API.updateOpportunity(editId, data);
        const o = state.opportunities.find(x => x.id === editId);
        if (o) Object.assign(o, updated, {
          id: updated._id || editId
        });
        toast('Opportunity updated successfully!');
      } else {
        // CREATE NEW via backend
        const created = await API.createOpportunity(data);
        state.opportunities.unshift({
          id: created._id,
          kind: created.kind,
          title: created.title,
          company: created.ownerName || state.business.name,
          category: created.category,
          city: created.city,
          area: created.area || '',
          investMin: created.investMin,
          investMax: created.investMax,
          space: created.space || 0,
          image: created.image,
          video: created.video || '',
          mediaType: created.mediaType || '',
          pdf: created.pdf || '',
          pdfName: created.pdfName || '',
          terms: created.terms,
          description: created.description || '',
          status: created.status || 'Open',
          applicants: created.applicants || 0,
          date: 'Just now',
          fromServer: true
        });
        toast('Opportunity published to database!');
      }

      //addCityOption($('#oppCity'), data.city);
      // populateOppCities();
      renderOppCatRail();
      populateOppCities();
      renderOpportunities();
      renderMyOpportunities();
      e.target.reset();
      $('#ofEditId').value = '';
      clearOppPhoto();
      $('#ofSpaceGroup').hidden = true;
      closeDialogs();
    } catch (err) {
      errEl.textContent = err.message || 'Failed to save opportunity.';
      errEl.hidden = false;
    }
  });
  /* o.image = uploadedOppImage || (data.kind === 'franchise' ? SU.categoryFallbackImage(data.category) : (data.kind === 'distributor' ? 'assets/cat-delivery.jpg' : 'assets/cat-all.jpg'));
      addCityOption($('#oppCity'), data.city);
      renderOpportunities();
      renderMyOpportunities();
      e.target.reset();
      $('#ofEditId').value = '';
      clearOppPhoto();
      $('#ofSpaceGroup').hidden = true;
      closeDialogs();
      sendUserEmailNotification('Opportunity Updated: ' + data.title, 'Your post "' + data.title + '" has been updated.');
      return;
    }
    const oppImage = uploadedOppImage || (data.kind === 'franchise' ? SU.categoryFallbackImage(data.category) : (data.kind === 'distributor' ? 'assets/cat-delivery.jpg' : 'assets/cat-all.jpg'));
    state.opportunities.unshift({
      id: 'OPP-' + String(state.opportunities.length + 1).padStart(2, '0'),
      kind: data.kind,
      title: data.title,
      company: state.business.name,
      category: data.category,
      city: data.city,
      area: data.area || '',
      investMin: data.investMin,
      investMax: data.investMax,
      space: data.space || 0,
      image: oppImage,
      terms: data.terms,
      description: data.description || '',
      status: 'Open',
      applicants: 0
    });
    addCityOption($('#oppCity'), data.city);
    renderOpportunities();
    renderMyOpportunities();
    e.target.reset();
    clearOppPhoto();
    $('#ofSpaceGroup').hidden = true;
    closeDialogs();
    sendUserEmailNotification('Opportunity Published: ' + data.title, 'Your opportunity "' + data.title + '" in ' + data.city + ' is now live.');
  });*/
  $('#applyForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const data = {
      name: f.get('name'),
      business: f.get('business'),
      role: f.get('role'),
      city: f.get('city'),
      phone: f.get('phone'),
      email: f.get('email'),
      message: f.get('message')
    };
    const errs = SU.validateApply(data);
    const errEl = $('#applyError');
    if (errs.length) {
      errEl.textContent = errs.join(' ');
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    const o = state.opportunities.find(x => x.id === f.get('oppId'));
    if (!o) {
      errEl.textContent = 'Opportunity not found.';
      errEl.hidden = false;
      return;
    }

    let savedId = 'APP-' + String(state.applications.length + 1).padStart(2, '0');
    try {
      const created = await API.submitApplication({
        opportunity: o.id,
        applicantName: data.name,
        businessName: data.business, // 👈 Must send this
        role: data.role,
        city: data.city,
        phone: data.phone, // 👈 Must send this
        email: data.email, // 👈 Must send this
        message: data.message, // 👈 Must send this
        applicantId: state.business._id || undefined
      });
      savedId = created._id;
      console.log('✅ Application saved to DB:', created);
    } catch (err) {
      console.warn('Backend save failed, saving locally:', err.message);
    }

    // Add to MY applications list
    state.applications.unshift({
      id: savedId,
      opportunity: o.title,
      company: o.company,
      city: data.city,
      sent: 'Just now',
      date: 'Just now',
      status: 'Sent',
      applicant: state.business.name,
      applicantId: state.business._id || ''
    });

    // If this is MY post, add to applicants list immediately
    if (SU.isOpportunityOwner(o, state.business.name)) {
      state.applicants.unshift({
        id: savedId,
        applicant: data.name,
        business: data.business, // 👈 Must include this
        for: o.title,
        phone: data.phone, // 👈 Must include this
        email: data.email, // 👈 Must include this
        message: data.message, // 👈 Must include this
        status: 'New',
        date: 'Just now'
      });
      o.applicants = (o.applicants || 0) + 1;
    }

    saveSession();
    renderMyOpportunities();
    renderOpportunities();
    e.target.reset();
    closeDialogs();
    sendUserEmailNotification('Franchise Application Sent', 'Your interest for "' + o.title + '" was sent to ' + o.company + '.');
  });
  $('#authForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const f = new FormData(e.target);

    // ✅ FIX 1: Removed space from 'mod e' -> 'mode'
    const mode = String(f.get('mode') || 'login').trim();

    const data = {
      fullName: String(f.get('fullName') || '').trim(),
      businessName: String(f.get('businessName') || '').trim(),
      city: String(f.get('city') || '').trim(),
      bizType: String(f.get('bizType') || 'Retailer / Buyer'),
      contact: String(f.get('contact') || '').trim(),
      password: String(f.get('password') || '')
    };

    // ✅ FIX 2: Safety check - ensure validateAuth returns an array
    let errs = [];
    try {
      if (typeof SU.validateAuth === 'function') {
        const result = SU.validateAuth(data, mode);
        errs = Array.isArray(result) ? result : [];
      } else {
        console.warn('SU.validateAuth not found');
        errs = ['Validation system not loaded. Please refresh.'];
      }
    } catch (validationErr) {
      console.error('Validation error:', validationErr);
      errs = ['An error occurred during validation.'];
    }

    const errEl = $('#authError');
    if (errs && errs.length > 0) {
      errEl.textContent = errs.join(' ');
      errEl.hidden = false;
      return;
    }

    errEl.hidden = true;
    const btn = $('#authSubmitBtn');
    const oldText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Please wait...';

    try {
      if (mode === 'signup') {
        const res = await API.signup({
          owner: data.fullName,
          name: data.businessName,
          city: data.city,
          type: data.bizType,
          email: data.contact,
          password: data.password
        });
        state.pendingAuth = {
          email: data.contact
        };
        $('#authFormStep').hidden = true;
        $('#authVerifyStep').hidden = false;
        $('#authTitle').textContent = 'Verify Your Email';
        $('#verifyTargetEmail').textContent = data.contact;
        $('#demoCodeValue').textContent = res.demoCode;
        $('#verifyCodeInput').value = '';
        $('#verifyError').hidden = true;
        startResendCooldown($('#resendCodeBtn'), $('#resendStatusText'));
      } else {
        const res = await API.login({
          email: data.contact,
          password: data.password
        });

        // === STEP 3: Save JWT & User to localStorage ===
        saveSession(res.token, res.user);
        syncHeader();
        // ================================================

        API.setToken(res.token);
        loginAsUser(res.user, res.message || ('Welcome back, ' + (res.user.owner || res.user.name) + '!'));
      }
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = oldText;
      }
    }
  });
  $('#authVerifyForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const errEl = $('#verifyError');
    const entered = String($('#verifyCodeInput').value || '').trim();
    if (!state.pendingAuth) {
      errEl.textContent = 'Session expired. Try again.';
      errEl.hidden = false;
      return;
    }
              try {
            const res = await API.verify({
              email: state.pendingAuth.email,
              code: entered
            });
            
            // === STEP 3: Save JWT & User to localStorage ===
            saveSession(res.token, res.user);
            syncHeader();
            // ================================================

            API.setToken(res.token);
            state.pendingAuth = null;
            loginAsUser(res.user, res.message || 'Email verified! Welcome.');
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    }
  });
  $('#waChatForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const input = $('#waMessageInput');
    sendChatMessage(input.value);
    input.value = '';
  });
  $('#chatSearchInput').addEventListener('input', renderInbox);
  const lsInput = $('#listingSearchInput');
  const dsInput = $('#dealSearchInput');
  const ssInput = $('#savedSearchInput');
  if (ssInput) ssInput.addEventListener('input', function () {
    savedSearchQuery = this.value;
    renderSaved();
  });
  if (dsInput) dsInput.addEventListener('input', function () {
    dealSearchQuery = this.value;
    renderDeals();
  });
  if (lsInput) lsInput.addEventListener('input', function () {
    listingSearchQuery = this.value;
    renderListings();
  });
  $('#profileForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  const f = new FormData(e.target);
  
  // 1. Update local state immediately (for UI responsiveness)
  const prevName = state.business.name || '';
  const prevEmail = state.business.email || '';
  const nextEmail = String(f.get('email') || '').trim();
  
  state.business.owner = String(f.get('owner') || '').trim();
  state.business.name = String(f.get('name') || '').trim() || 'My Business';
  state.business.type = f.get('type');
  state.business.city = String(f.get('city') || '').trim();
  state.business.state = String(f.get('state') || '').trim();
  state.business.phone = String(f.get('phone') || '').trim();
  state.business.email = nextEmail;
  if (nextEmail && nextEmail.toLowerCase() !== prevEmail.toLowerCase()) state.business.emailVerified = false;
  state.business.gst = String(f.get('gst') || '').trim().toUpperCase();
  state.business.description = String(f.get('description') || '').trim();

  // Update references in other data if name changed
  if (prevName && state.business.name !== prevName) {
    state.opportunities.forEach(function (o) {
      if (SU.isOpportunityOwner(o, prevName)) o.company = state.business.name;
    });
    state.products.forEach(function (p) {
      if (String(p.seller || '').trim().toLowerCase() === prevName.trim().toLowerCase()) p.seller = state.business.name;
    });
  }

  // 2. Call Backend API to save to MongoDB
  const btn = e.target.querySelector('button[type="submit"]');
  const oldBtnText = btn ? btn.textContent : 'Save';
  if (btn) { btn.disabled = true; btn.textContent = 'Saving...'; }

  try {
    const res = await API.updateProfile({
      owner: state.business.owner,
      name: state.business.name,
      type: state.business.type,
      city: state.business.city,
      state: state.business.state,
      phone: state.business.phone,
      gst: state.business.gst,
      description: state.business.description
    });
    
    // Sync local state with server response (ensures _id and flags are correct)
    if (res.user) {
      Object.assign(state.business, res.user);
      if (res.user.id) state.business._id = res.user.id;
    }
    toast('Profile saved to database!');
  } catch (err) {
    console.error('Profile save failed:', err);
    toast('Saved locally, but database update failed: ' + err.message);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = oldBtnText; }
  }

  // 3. Finalize UI
  state.profileEditing = false;
  saveSession();
  syncAuthUI(); // This triggers renderVerification() which checks GST for 100%
  
  sendUserEmailNotification('Business Profile Updated', 'Your profile for "' + state.business.name + '" was saved.');
});


  /* ================= INIT ================= */
  function addCityOption(selectEl, city) {
    if (!selectEl || !city) return;
    const exists = Array.prototype.some.call(selectEl.options, opt => opt.textContent === city);
    if (!exists) {
      const o = document.createElement('option');
      o.textContent = city;
      selectEl.appendChild(o);
    }
  }

  /* ---------- MARKETPLACE CITY PROGRAM (products only) ---------- */
  function populateMarketplaceCities() {
    const cities = new Set();
    state.products.forEach(p => {
      if (p.city && p.city !== 'All India') cities.add(p.city);
    });
    const sorted = Array.from(cities).sort();
    const sel = $('#locationFilter');
    if (!sel) return;
    const keep = sel.value;
    sel.innerHTML = '<option value="">All India</option>';
    sorted.forEach(c => {
      const o = document.createElement('option');
      o.value = c;
      o.textContent = c;
      sel.appendChild(o);
    });
    if (keep && sorted.indexOf(keep) !== -1) sel.value = keep;
  }

  /* ---------- FRANCHISE CITY PROGRAM (opportunities only) ---------- */
  function populateOppCities() {
    const sel = $('#oppCity');
    if (!sel) return;
    const cities = new Set();
    state.opportunities.forEach(o => {
      if (o.city && o.city !== 'All India') cities.add(o.city);
    });
    const sorted = Array.from(cities).sort();
    const keep = sel.value;
    sel.innerHTML = '<option value="">All Cities</option>';
    sorted.forEach(c => {
      const o = document.createElement('option');
      o.value = c;
      o.textContent = c;
      sel.appendChild(o);
    });
    if (keep && sorted.indexOf(keep) !== -1) sel.value = keep;
  }

  function renderMyOpportunities() {
    // 1. My posts
    $('#myPostRows').innerHTML = state.opportunities.filter(o => SU.isOpportunityOwner(o, state.business.name)).map(function (o) {
      return '<tr><td><b>' + SU.escapeHtml(o.title) + '</b></td><td>' + o.kind + '</td><td>' + SU.escapeHtml(o.city) + '</td><td>' + (o.applicants || 0) + '</td><td class="muted">' + SU.escapeHtml(o.date || '—') + '</td><td><span class="status ' + (o.status === 'Closed' ? 'closed' : '') + '">' + o.status + '</span></td><td><div class="table-actions"><button class="btn secondary small" type="button" data-action="edit-opportunity" data-id="' + o.id + '">Edit</button><button class="btn secondary small" type="button" data-action="toggle-post" data-id="' + o.id + '">' + (o.status === 'Closed' ? 'Reopen' : 'Close') + '</button></div></td></tr>';
    }).join('') || '<tr><td colspan="7" class="muted">You have not posted any opportunities yet.</td></tr>';

    // 2. Applicants for my posts (✅ ALREADY LIVE WITH DATE COLUMN)
    $('#applicantRows').innerHTML = state.applicants.map(function (a) {
      const accepted = a.status === 'Accepted';
      const contact = accepted ? a.phone + ' - ' + (a.email || '-') : SU.maskPhone(a.phone) + ' - ' + SU.maskEmail(a.email);
      const decision = a.status === 'New' ?
        '<button class="btn secondary small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="Shortlisted">Shortlist</button> ' +
        '<button class="btn small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="Accepted">Accept</button> ' +
        '<button class="btn danger small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="Rejected">Reject</button>' :
        '<button class="btn secondary small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="New">Undo</button>';
      const stClass = a.status === 'New' ? 'pending' : a.status === 'Rejected' ? 'red' : a.status === 'Accepted' ? '' : 'blue';
      return '<tr><td><b>' + SU.escapeHtml(a.applicant) + '</b></td>' +
        '<td>' + SU.escapeHtml(a.business) + '</td>' +
        '<td>' + SU.escapeHtml(a.for) + '</td>' +
        '<td class="muted">' + contact + '</td>' +
        '<td class="muted">' + SU.escapeHtml(a.message || '-') + '</td>' +
        '<td class="muted">' + SU.escapeHtml(a.date || '—') + '</td>' + // ✅ DATE COLUMN
        '<td><span class="status ' + stClass + '">' + a.status + '</span></td>' +
        '<td>' + decision + '</td></tr>';
    }).join('') || '<tr><td colspan="8" class="muted">No applicants yet.</td></tr>';

    // 3. My applications (✅ ALREADY WITH DATE COLUMN)
    const myApplications = state.applications.filter(a =>
      !state.auth.loggedIn ||
      a.applicantId === state.business._id ||
      a.applicant === state.business.name
    );
    $('#applicationRows').innerHTML = myApplications.map(function (a) {
      return '<tr><td><b>' + a.id + '</b></td><td>' + SU.escapeHtml(a.opportunity) + '</td><td>' + SU.escapeHtml(a.company) + '</td><td>' + SU.escapeHtml(a.city) + '</td><td class="muted">' + SU.escapeHtml(a.sent || '—') + '</td><td class="muted">' + SU.escapeHtml(a.date || '—') + '</td><td><span class="status blue">' + a.status + '</span></td></tr>';
    }).join('') || '<tr><td colspan="7" class="muted">You have not applied to any opportunities yet.</td></tr>';
  }
  /*$('#applicantRows').innerHTML = state.applicants.map(function (a) {
       const accepted = a.status === 'Accepted';
       const contact = accepted ? a.phone + ' - ' + (a.email || '-') : SU.maskPhone(a.phone) + ' - ' + SU.maskEmail(a.email);
       const decision = a.status === 'New' ?
         '<button class="btn secondary small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="Shortlisted">Shortlist</button> <button class="btn small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="Accepted">Accept</button> <button class="btn danger small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="Rejected">Reject</button>' :
         '<button class="btn secondary small" type="button" data-action="applicant" data-id="' + a.id + '" data-status="New">Undo</button>';
       return '<tr><td><b>' + SU.escapeHtml(a.applicant) + '</b></td><td>' + SU.escapeHtml(a.business) + '</td><td>' + SU.escapeHtml(a.for) + '</td><td class="muted">' + contact + '</td><td class="muted">' + SU.escapeHtml(a.message || '-') + '</td><td><span class="status ' + (a.status === 'New' ? 'pending' : a.status === 'Rejected' ? 'red' : a.status === 'Accepted' ? '' : 'blue') + '">' + a.status + '</span></td><td>' + decision + '</td></tr>';
     }).join('') || '<tr><td colspan="7" class="muted">No applicants yet.</td></tr>';

     $('#applicationRows').innerHTML = state.applications.map(function (a) {
       return '<tr><td><b>' + a.id + '</b></td><td>' + SU.escapeHtml(a.opportunity) + '</td><td>' + SU.escapeHtml(a.company) + '</td><td>' + SU.escapeHtml(a.city) + '</td><td>' + a.sent + '</td><td><span class="status blue">' + a.status + '</span></td></tr>';
     }).join('') || '<tr><td colspan="6" class="muted">You have not applied to any opportunities yet.</td></tr>';
   }*/
  // Filter to show only applications submitted by the logged-in user



  function init() {
    loadSession();
    populateMarketplaceCities(); // 👈 marketplace only
    renderWelcomeShowcase();
    renderSaved();
    renderListings();
    renderDeals();
    renderOrders();
    renderOppCatRail(); // 👈 build franchise chips
    renderOpportunities();
    renderMyOpportunities();
    syncAuthUI();
    loadServerProducts().then(() => {
      populateMarketplaceCities();
      loadServerOpportunities();
      renderWelcomeShowcase();
    });
    const hash = (location.hash || '#marketplace').slice(1);
    showPage(state.auth.loggedIn ? (hash || 'marketplace') : 'marketplace');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* ---- FETCH ALL DATA FROM BACKEND ---- */
  async function loadServerProducts() {
    try {
      const serverItems = await API.getProducts();
      console.log('BOX /api/products returned:', Array.isArray(serverItems) ? serverItems.length + ' items' : serverItems);
      if (!Array.isArray(serverItems)) return;
      const myId = String(state.business._id || '');
      console.log('KEY My user _id:', myId);
      let addedProducts = 0;
      let addedListings = 0;
      serverItems.forEach(sp => {
        const sid = String(sp._id);
        if (state.products.some(p => String(p.id) === sid)) return;
        const isMine = myId && String(sp.seller) === myId;
        const mapped = {
          id: sid,
          name: sp.name,
          category: sp.category,
          seller: sp.sellerName || 'Unknown',
          sellerEmail: sp.sellerEmail || '',
          sellerId: sp.seller || '',
          type: sp.type || 'Distributor',
          city: sp.city || '',
          qty: sp.qty,
          unit: sp.unit || 'Units',
          price: sp.price,
          moq: sp.moq || 1,
          image: sp.image || ('assets/cat-' + String(sp.category || '').toLowerCase().replace(/\s+/g, '') + '.jpg'),
          verified: !!sp.verified,
          gst: !!sp.gst,
          assure: !!sp.assure,
          rating: sp.rating || 'New',
          years: sp.years || 'Active seller',
          response: sp.response || '90%',
          dispatch: sp.dispatch || '1-2 days',
          description: sp.description || '',
          isCustom: true,
          fromServer: true,
          status: sp.status || 'Published'
        };
        state.products.push(mapped);
        addedProducts++;
        // 👇 KEY FIX: If product belongs to logged-in user, also add to My Stock
        if (isMine && !state.listings.some(l => String(l.id) === sid)) {
          state.listings.push({
            id: sid,
            name: mapped.name,
            category: mapped.category,
            city: mapped.city,
            qty: mapped.qty,
            unit: mapped.unit,
            price: mapped.price,
            image: mapped.image,
            status: mapped.status,
            sellerEmail: mapped.sellerEmail,
            date: sp.createdAt ?
              new Date(sp.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              }) : '—',
            fromServer: true
          });
          addedListings++;
        }
      });
      console.log('OK Added', addedProducts, 'to Marketplace,', addedListings, 'to My Stock');
      if (addedProducts) renderProducts();
      if (addedListings) renderListings();
      if (Object.keys(state.shortlist).length) renderSaved();
    } catch (err) {
      console.warn('Could not load server products:', err.message);
    }
  }
  async function loadServerDeals() {
    if (!state.auth.loggedIn) return;
    try {
      const serverDeals = await API.getDeals();
      console.log('📦 /api/deals returned:', Array.isArray(serverDeals) ? serverDeals.length + ' deals' : serverDeals);
      if (!Array.isArray(serverDeals)) return;

      // Clear existing server deals to avoid duplicates on refresh
      // Keep only seed deals (those with string IDs like "DEAL-2401")
      state.sent = state.sent.filter(d => !/^[0-9a-f]{24}$/i.test(d.id));
      state.received = state.received.filter(d => !/^[0-9a-f]{24}$/i.test(d.id));

      let addedSent = 0;
      let addedReceived = 0;

      serverDeals.forEach(d => {
        const isMe = String(d.buyer) === String(state.business._id);
        const direction = isMe ? 'sent' : 'received';

        const mappedDeal = {
          id: d._id,
          direction: direction,
          productId: d.productId,
          product: d.productName,
          counterparty: isMe ? d.sellerName : d.buyerName,
          qty: d.qty,
          unit: d.unit,
          listedPrice: d.listedPrice,
          offerPrice: d.offerPrice,
          date: new Date(d.createdAt).toLocaleDateString('en-IN'),
          status: d.status,
          history: d.history || []
        };

        if (direction === 'sent') {
          state.sent.push(mappedDeal);
          addedSent++;
        } else {
          state.received.push(mappedDeal);
          addedReceived++;
        }
      });

      console.log('✅ Added', addedSent, 'sent deals,', addedReceived, 'received deals');
      renderDeals();
    } catch (err) {
      console.warn('Could not load deals:', err.message);
    }
  }
  async function loadServerOrders() {
    console.log('🔍 loadServerOrders called, loggedIn:', state.auth.loggedIn);
    if (!state.auth.loggedIn) {
      console.warn('⚠️ Not logged in, skipping orders load');
      return;
    }
    try {
      const serverOrders = await API.getOrders();
      console.log('📦 /api/orders returned:', serverOrders);

      if (!Array.isArray(serverOrders)) {
        console.warn('⚠️ serverOrders is not an array:', serverOrders);
        return;
      }

      console.log('📊 Processing', serverOrders.length, 'orders');
      let added = 0;

      serverOrders.forEach(o => {
        console.log('🔎 Checking order:', o._id || o.id);

        // Skip if already in state
        if (state.orders.find(x => x.id === o._id || x.id === o.id)) {
          console.log('⏭️ Skipping duplicate:', o._id || o.id);
          return;
        }

        const isBuyer = String(o.buyer) === String(state.business._id);
        const counterparty = isBuyer ? o.sellerName : o.buyerName;

        const newOrder = {
          id: o._id || o.id,
          product: o.productName || o.product,
          business: counterparty || 'Unknown',
          qty: (o.qty || 0) + ' ' + (o.unit || 'Units'),
          total: o.total || 0,
          date: o.orderDate ? new Date(o.orderDate).toLocaleDateString('en-IN') : 'Just now',
          status: o.status || 'Confirmed'
        };

        console.log('✅ Adding order:', newOrder);
        state.orders.unshift(newOrder);
        added++;
      });

      console.log('🎉 Added', added, 'orders to state. Total orders:', state.orders.length);
      renderOrders();
    } catch (err) {
      console.error('❌ Could not load orders:', err);
    }
  }
  async function loadMyApplicants() {
    if (!state.auth.loggedIn) return;
    try {
      const apps = await API.getMyApplicants();
      console.log('📥 Loaded applicants from DB:', apps);
      if (!Array.isArray(apps)) return;

      state.applicants = apps.map(a => {
        const opp = state.opportunities.find(o =>
          String(o.id) === String(a.opportunity) ||
          String(o._id) === String(a.opportunity)
        );
        return {
          id: a._id,
          applicant: a.applicantName || 'Unknown',
          business: a.businessName || '—', // Fallback if undefined
          for: opp ? opp.title : 'Opportunity',
          phone: a.phone || '', // Fallback if undefined
          email: a.email || '', // Fallback if undefined
          message: a.message || '', // Fallback if undefined
          status: a.status || 'New',
          date: a.createdAt ? fmtWhen(a.createdAt) : '—'
        };
      });

      console.log('✅ Set state.applicants to', state.applicants.length, 'items');
      renderMyOpportunities();
    } catch (err) {
      console.warn('Could not load applicants:', err.message);
    }
  } // 1. Load Applicants for MY posts (Fixes "Applicants for my posts" table)

  /*async function loadMyApplicants() {
    if (!state.auth.loggedIn) return;
    try {
      const apps = await API.getMyApplicants();
      console.log('📥 Loaded applicants from DB:', apps);
      if (!Array.isArray(apps)) return;

      // Build fresh array (don't rely on seed)
      const list = apps.map(a => {
        const opp = state.opportunities.find(o =>
          String(o.id) === String(a.opportunity) ||
          String(o._id) === String(a.opportunity)
        );
        return {
          id: a._id,
          applicant: a.applicantName || 'Unknown',
          business: a.businessName || '—',
          for: opp ? opp.title : 'Opportunity',
          phone: a.phone || '',
          email: a.email || '',
          message: a.message || '',
          status: a.status || 'New'
        };
      });

      state.applicants = list;
      console.log('✅ Set state.applicants to', state.applicants.length, 'items');

      // 👇 CRITICAL: render AFTER assigning
      renderMyOpportunities();
    } catch (err) {
      console.warn('Could not load applicants:', err.message);
    }
  }*/

  // 2. Load MY Applications (Fixes "My applications" table privacy)
  async function loadMyApplications() {
    if (!state.auth.loggedIn) return;
    try {
      const apps = await API.getMyApplications();
      console.log('📥 Loaded my applications from DB:', apps);
      if (!Array.isArray(apps)) return;

      const dbList = apps.map(a => {
        const opp = state.opportunities.find(o =>
          String(o.id) === String(a.opportunity) || String(o._id) === String(a.opportunity)
        );
        return {
          id: a._id,
          opportunity: opp ? opp.title : 'Opportunity',
          company: opp ? opp.company : 'Unknown',
          city: a.city || '—',
          sent: fmtWhen(a.createdAt),
          date: fmtWhen(a.createdAt), // 👈 real timestamp from MongoDB
          status: 'Sent',
          applicant: a.applicantName,
          applicantId: a.applicantId,
          fromServer: true
        };
      });

      // keep locally-added ones not yet in DB
      const dbIds = new Set(dbList.map(x => String(x.id)));
      const localKept = state.applications.filter(x =>
        !dbIds.has(String(x.id)) && !/^[0-9a-f]{24}$/i.test(String(x.id))
      );
      state.applications = dbList.concat(localKept);

      console.log('✅ Set state.applications to', state.applications.length, 'items');
      renderMyOpportunities();
    } catch (err) {
      console.warn('Could not load my applications:', err.message);
    }
  }

  async function loadServerOpportunities() {
    try {
      const serverOpps = await API.getOpportunities();
      console.log('🏪 /api/opportunities returned:', Array.isArray(serverOpps) ? serverOpps.length + ' opps' : serverOpps);
      if (!Array.isArray(serverOpps)) return;

      // Clear old server opportunities to avoid duplicates
      state.opportunities = state.opportunities.filter(o => !/^[0-9a-f]{24}$/i.test(o.id));

      let added = 0;
      serverOpps.forEach(o => {
        const mapped = {
          id: o._id,
          kind: o.kind,
          title: o.title,
          company: o.ownerName || 'Unknown',
          category: o.category,
          city: o.city,
          area: o.area || '',
          investMin: o.investMin || 0,
          investMax: o.investMax || 0,
          space: o.space || 0,
          image: o.image || '',
          terms: o.terms || '',
          description: o.description || '',
          status: o.status || 'Open',
          applicants: o.applicants || 0,
          date: o.createdAt ? fmtWhen(o.createdAt) : '—',
          fromServer: true
        };
        state.opportunities.push(mapped);
        added++;
      });
      console.log('✅ Added', added, 'server opportunities');
      populateOppCities();
      renderOpportunities();
      renderOppCatRail();
      renderMyOpportunities();
      renderWelcomeFranchiseCards();
    } catch (err) {
      console.warn('Could not load opportunities:', err.message);
    }
  }


})();