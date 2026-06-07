/* =============================================
   JCAyaan (Pvt) Limited — Product Data Layer
   ============================================= */
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx8yIf0ymdlSpQQI3M9l4NIsZmDkLcH01uJTuclwC7iymBhN50ey3MBZKb76Y5RY0SQ/exec';
const WA_NUMBER = '94740112230'; // WhatsApp: +94 74 011 2230
const PRODUCTS_KEY = 'jcayaan_products';
const AUTH_KEY = 'jcayaan_auth';

// ── Default products (shown on first visit) ──────────────────────────────────
const DEFAULT_PRODUCTS = [
  {
    id:'dp001', name:'Green Leaf Eyelet Curtain', category:'eyelet', price:4990,
    image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=600&fit=crop&auto=format',
    description:'Stunning green leaf pattern eyelet curtains. Premium polyester blend fabric with UV protection. Easy ring-top installation. Available in custom sizes to perfectly fit your windows.',
    featured:true, inStock:true
  },
  {
    id:'dp002', name:'Beige Eyelet Curtain', category:'eyelet', price:4490,
    image:'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&h=600&fit=crop&auto=format',
    description:'Elegant neutral beige eyelet curtains that complement any décor. Smooth woven texture with silver eyelet rings. Machine washable. Sold per pair.',
    featured:true, inStock:true
  },
  {
    id:'dp003', name:'Brown Pattern Curtain', category:'pleated', price:5290,
    image:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=600&fit=crop&auto=format',
    description:'Rich brown patterned pleated curtains with classic triple-pinch pleat heading. Adds warmth and sophistication to living rooms and bedrooms. Heavy-duty fabric with excellent drape.',
    featured:true, inStock:true
  },
  {
    id:'dp004', name:'Linen Sheer Curtain', category:'sheer', price:3990,
    image:'https://images.unsplash.com/photo-1615873968403-89e068629265?w=500&h=600&fit=crop&auto=format',
    description:'Light and breezy linen sheer curtains that filter sunlight softly. Creates an airy, romantic ambiance. Perfect for living rooms, dining rooms and bedrooms.',
    featured:true, inStock:true
  },
  {
    id:'dp005', name:'Blackout Eyelet Curtain', category:'blackout', price:5990,
    image:'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=500&h=600&fit=crop&auto=format',
    description:'Premium triple-weave blackout curtains blocking 99% of light. Thermal insulation reduces energy costs. Perfect for bedrooms, shift workers, babies rooms and home theatres.',
    featured:true, inStock:true
  },
  {
    id:'dp006', name:'Luxury Valance Curtain', category:'valance', price:6490,
    image:'https://images.unsplash.com/photo-1505577058444-a3dab90d4253?w=500&h=600&fit=crop&auto=format',
    description:'Opulent valance curtains with ornate pelmet and gold tassel trimmings. A stunning statement piece. Hand-crafted with premium velvet fabric. Custom sizes available.',
    featured:true, inStock:true
  },
  {
    id:'dp007', name:'White Ready Made Curtain', category:'ready-made', price:3490,
    image:'https://images.unsplash.com/photo-1517705008128-361805f42e86?w=500&h=600&fit=crop&auto=format',
    description:'Crisp white ready-made curtains for instant transformation. Fresh, versatile look that suits any interior. Machine washable polyester. Available in standard drop sizes.',
    featured:false, inStock:true
  },
  {
    id:'dp008', name:'Olive Pleated Curtain', category:'pleated', price:5590,
    image:'https://images.unsplash.com/photo-1560448205-4d9b3e6bb6db?w=500&h=600&fit=crop&auto=format',
    description:'Contemporary olive green pinch-pleat curtains. Rich matte fabric with excellent light-filtering properties. Adds an earthy, natural feel to any room.',
    featured:false, inStock:true
  },
  {
    id:'dp009', name:'Grey Linen Curtain', category:'linen', price:4290,
    image:'https://images.unsplash.com/photo-1567538096630-e4e4a4ec8d6e?w=500&h=600&fit=crop&auto=format',
    description:'Sophisticated grey linen curtains with a natural textured weave. Soft drape with light filtering effect. Ideal for modern minimalist interiors.',
    featured:false, inStock:true
  },
  {
    id:'dp010', name:'Cream Sheer Voile Curtain', category:'sheer', price:2990,
    image:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500&h=600&fit=crop&auto=format',
    description:'Delicate cream voile sheer curtains with a subtle embroidered border. Gently diffuses light while maintaining privacy. Easy care and machine washable.',
    featured:false, inStock:true
  }
];

// ── Category definitions ─────────────────────────────────────────────────────
const CATEGORIES = [
  { id:'all',        label:'All Curtains', icon:'fa-border-all' },
  { id:'ready-made', label:'Ready Made',   icon:'fa-table-columns' },
  { id:'eyelet',     label:'Eyelet',       icon:'fa-circle-notch' },
  { id:'pleated',    label:'Pleated',      icon:'fa-layer-group' },
  { id:'linen',      label:'Linen',        icon:'fa-wind' },
  { id:'sheer',      label:'Sheer',        icon:'fa-cloud' },
  { id:'blackout',   label:'Blackout',     icon:'fa-moon' },
  { id:'valance',    label:'Valance',      icon:'fa-crown' },
];

// ── Storage helpers ──────────────────────────────────────────────────────────
function getProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch(e) {}
  saveProducts(DEFAULT_PRODUCTS);
  return DEFAULT_PRODUCTS;
}

function saveProducts(arr) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(arr));
}

function addProduct(p) {
  const list = getProducts();
  p.id = 'p_' + Date.now();
  list.push(p);
  saveProducts(list);
  return p;
}

function updateProduct(id, data) {
  const list = getProducts();
  const i = list.findIndex(p => p.id === id);
  if (i !== -1) { list[i] = { ...list[i], ...data }; saveProducts(list); return true; }
  return false;
}

function deleteProduct(id) {
  saveProducts(getProducts().filter(p => p.id !== id));
}

function getProductById(id) {
  return getProducts().find(p => p.id === id) || null;
}

function getFeatured() {
  return getProducts().filter(p => p.featured && p.inStock);
}

function getByCategory(cat) {
  const all = getProducts().filter(p => p.inStock);
  return (!cat || cat === 'all') ? all : all.filter(p => p.category === cat);
}

function getCatLabel(id) {
  return CATEGORIES.find(c => c.id === id)?.label || id;
}

// ── WhatsApp link builder ────────────────────────────────────────────────────
function waLink(product) {
  const msg = encodeURIComponent(
    `Hello JCAyaan! 👋\n\nI'm interested in:\n*${product.name}*\nPrice: Rs. ${Number(product.price).toLocaleString()}\n\nPlease send more details and availability. 🙏`
  );
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

function waGeneral() {
  const msg = encodeURIComponent('Hello JCAyaan! 👋\n\nI would like to inquire about your curtains. Please assist me.');
  return `https://wa.me/${WA_NUMBER}?text=${msg}`;
}

// ── Product card renderer ────────────────────────────────────────────────────
function productCard(p, opts = {}) {
  const fallback = 'https://placehold.co/500x600/2D6A4F/F5F0E8?text=JCAyaan';
  return `
  <div class="product-card">
    <div class="prod-img-wrap">
      <img src="${p.image||fallback}" alt="${p.name}" loading="lazy"
           onerror="this.src='${fallback}'">
      ${p.featured ? '<span class="prod-badge">Featured</span>' : ''}
      <button class="wish-btn" onclick="this.classList.toggle('active')" title="Wishlist">
        <i class="fas fa-heart"></i>
      </button>
    </div>
    <div class="prod-info">
      ${opts.showCat ? `<div class="prod-cat-tag">${getCatLabel(p.category)}</div>` : ''}
      <div class="prod-name" title="${p.name}">${p.name}</div>
      <div class="prod-price">Rs. ${Number(p.price).toLocaleString()}</div>
      <div class="prod-actions">
        <a href="product.html?id=${p.id}" class="btn-details">View Details</a>
        <a href="${waLink(p)}" target="_blank" rel="noopener" class="btn-wa">
          <i class="fab fa-whatsapp"></i> WhatsApp
        </a>
      </div>
    </div>
  </div>`;
}

// ── Toast notification ───────────────────────────────────────────────────────
function toast(msg, type = 'success') {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.classList.add('show');
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 300); }, 3000);
  });
}

// ── Auth helpers (client-side, for GitHub Pages) ─────────────────────────────
const ADMIN_USER = 'jcayaan';
const ADMIN_PASS = 'Admin@2024';

function isLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === 'yes';
}
function doLogin(u, p) {
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    sessionStorage.setItem(AUTH_KEY, 'yes');
    return true;
  }
  return false;
}
function doLogout() {
  sessionStorage.removeItem(AUTH_KEY);
  window.location.href = '../admin.html';
}

// ── Nav active link highlighter ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});
