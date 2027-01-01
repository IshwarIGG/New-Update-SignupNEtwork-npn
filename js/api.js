// (function (root) {
//   'use strict';

//   var BASE = 'http://localhost:5000/api';
//   var TOKEN_KEY = 'su_jwt_token';
(function (root) {
'use strict';
// ✅ Smart BASE: localhost when testing, Render URL when live
var LIVE_BACKEND = 'https://REPLACE-WITH-YOUR-RENDER-URL.onrender.com';
var BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? 'http://localhost:5000/api'
  : LIVE_BACKEND + '/api';
var TOKEN_KEY = 'su_jwt_token';

  function getToken() { return sessionStorage.getItem(TOKEN_KEY) || ''; }
  function setToken(t) { if (t) { sessionStorage.setItem(TOKEN_KEY, t); } else { sessionStorage.removeItem(TOKEN_KEY); } }
  function clearToken() { sessionStorage.removeItem(TOKEN_KEY); }

  function request(path, options) {
    var opts = options || {};
    var headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
    var token = getToken();
    if (token) { headers['Authorization'] = 'Bearer ' + token; }
    var body = opts.body;
    if (body && typeof body !== 'string') { body = JSON.stringify(body); }
    return fetch(BASE + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: body
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok) { throw new Error(data.error || ('Request failed: ' + res.status)); }
        return data;
      });
    });
  }

  root.API = {
    getToken: getToken,
    setToken: setToken,
    clearToken: clearToken,

    // Auth
    signup: function (b) { return request('/auth/signup', { method: 'POST', body: b }); },
    verify: function (b) { return request('/auth/verify', { method: 'POST', body: b }); },
    login:  function (b) { return request('/auth/login',  { method: 'POST', body: b }); },
    me:     function ()  { return request('/auth/me'); },

    // Products
    getProducts:   function (p) { return request('/products?' + new URLSearchParams(p || {}).toString()); },
    getMyProducts: function ()  { return request('/products/mine'); },
    createProduct: function (b) { return request('/products', { method: 'POST', body: b }); },
    updateProduct: function (id, b) { return request('/products/' + id, { method: 'PUT', body: b }); },
    toggleProduct: function (id) { return request('/products/' + id + '/status', { method: 'PATCH' }); },
    deleteProduct: function (id) { return request('/products/' + id, { method: 'DELETE' }); },

      // Deals
  createDeal:    function (b) { return request('/deals', { method: 'POST', body: b }); },
  getDeals:      function () { return request('/deals'); },
  respondDeal:   function (id, b) { return request('/deals/' + id + '/respond', { method: 'POST', body: b }); },

  // Orders
    // Orders
  getOrders: function () { return request('/orders'); },
  createOrder: function (b) { return request('/orders', { method: 'POST', body: b }); },
  updateOrderStatus: function (id, status) { return request('/orders/' + id + '/status', { method: 'PATCH', body: { status: status } }); },

    // Opportunities (Franchise & Partners)
  getOpportunities: function (p) { return request('/opportunities' + (p ? '?' + new URLSearchParams(p) : '')); },
  createOpportunity: function (b) { return request('/opportunities', { method: 'POST', body: b }); },
  updateOpportunity: function (id, b) { return request('/opportunities/' + id, { method: 'PUT', body: b }); },
  toggleOpportunity: function (id) {  return request('/opportunities/' + id + '/status', { method: 'PATCH' }); },
  deleteOpportunity: function (id) {  return request('/opportunities/' + id, { method: 'DELETE' });  },
   // Applications (Franchise)
  submitApplication: function (b) { return request('/applications', { method: 'POST', body: b }); },
  getMyApplicants: function () { return request('/applications/my-posts'); },
  getMyApplications: function () { return request('/applications/mine'); },
  updateApplicationStatus: function (id, status) { return request('/applications/' + id + '/status', { method: 'PATCH', body: { status } }); },
 // getMyApplications: function () { return request('/applications/mine'); },
   // ✅ STEP 2: Profile Update (for Checklist #5)
  updateProfile: async function (data) {
    const token = localStorage.getItem('sua_token');
    const res = await fetch(BASE + '/auth/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to update profile');
    return json;
  },
};
})(typeof window !== 'undefined' ? window : globalThis);