/* =============================================
   JCAyaan Admin Panel — Full CRUD Logic
   ============================================= */

let editingId = null;

// ── Guard: redirect if not logged in ─────────────────────────────────────────
function guardAdmin() {
  if (!isLoggedIn()) {
    window.location.href = '../admin.html';
  }
}

// ── Dashboard stats ───────────────────────────────────────────────────────────
function updateStats() {
  const all = getProducts();
  const featured = all.filter(p => p.featured);
  const inStock  = all.filter(p => p.inStock);
  const cats     = [...new Set(all.map(p => p.category))];

  document.getElementById('stat-total').textContent   = all.length;
  document.getElementById('stat-featured').textContent= featured.length;
  document.getElementById('stat-instock').textContent = inStock.length;
  document.getElementById('stat-cats').textContent    = cats.length;
}

// ── Render products table ─────────────────────────────────────────────────────
function renderTable(products) {
  const tbody = document.getElementById('prod-tbody');
  if (!products.length) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--text-muted)">
      <i class="fas fa-box-open" style="font-size:36px;display:block;margin-bottom:12px;color:var(--border)"></i>
      No products found. Add your first product!
    </td></tr>`;
    return;
  }
  const fallback = 'https://placehold.co/80x80/2D6A4F/F5F0E8?text=IMG';
  tbody.innerHTML = products.map(p => `
    <tr>
      <td>
        <img src="${p.image||fallback}" alt="${p.name}" class="prod-thumb"
             onerror="this.src='${fallback}'">
      </td>
      <td style="max-width:180px">
        <div style="font-weight:500;font-size:13px;margin-bottom:3px">${p.name}</div>
        ${p.featured ? '<span class="feat-pill">⭐ Featured</span>' : ''}
      </td>
      <td><span class="cat-pill">${getCatLabel(p.category)}</span></td>
      <td style="font-weight:600;color:var(--dark-green)">Rs. ${Number(p.price).toLocaleString()}</td>
      <td>
        <span class="${p.inStock ? 'stock-on' : 'stock-off'}">
          <i class="fas fa-circle" style="font-size:8px"></i>
          ${p.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </td>
      <td>
        <div class="tbl-actions">
          <button class="btn-edit" onclick="openEdit('${p.id}')">
            <i class="fas fa-pen"></i> Edit
          </button>
          <button class="btn-toggle" onclick="toggleFeatured('${p.id}')">
            ${p.featured ? '★ Unfeature' : '☆ Feature'}
          </button>
          <button class="btn-del" onclick="confirmDelete('${p.id}', '${p.name.replace(/'/g,"\\'")}')">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>`).join('');
}

// ── Filter/search logic ───────────────────────────────────────────────────────
function loadTable() {
  const query = (document.getElementById('search-input')?.value || '').toLowerCase();
  const cat   = document.getElementById('filter-cat')?.value || 'all';
  let list    = getProducts();

  if (cat !== 'all') list = list.filter(p => p.category === cat);
  if (query) list = list.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );
  renderTable(list);
  updateStats();
}

// ── Toggle featured ───────────────────────────────────────────────────────────
function toggleFeatured(id) {
  const p = getProductById(id);
  if (!p) return;
  updateProduct(id, { featured: !p.featured });
  loadTable();
  toast(p.featured ? 'Removed from featured' : 'Marked as featured ⭐', 'success');
}

// ── Delete with confirmation ──────────────────────────────────────────────────
function confirmDelete(id, name) {
  if (confirm(`Delete "${name}"?\n\nThis cannot be undone.`)) {
    deleteProduct(id);
    loadTable();
    toast('Product deleted', 'error');
  }
}

// ── Open Add modal ────────────────────────────────────────────────────────────
function openAdd() {
  editingId = null;
  document.getElementById('modal-title').textContent = 'Add New Product';
  document.getElementById('prod-form').reset();
  document.getElementById('img-prev').style.display = 'none';
  document.getElementById('img-prev').src = '';
  openModal();
}

// ── Open Edit modal ───────────────────────────────────────────────────────────
function openEdit(id) {
  const p = getProductById(id);
  if (!p) return;
  editingId = id;
  document.getElementById('modal-title').textContent = 'Edit Product';
  document.getElementById('f-name').value     = p.name;
  document.getElementById('f-cat').value      = p.category;
  document.getElementById('f-price').value    = p.price;
  document.getElementById('f-image').value    = p.image || '';
  document.getElementById('f-desc').value     = p.description || '';
  document.getElementById('f-featured').checked = !!p.featured;
  document.getElementById('f-instock').checked  = p.inStock !== false;

  const prev = document.getElementById('img-prev');
  if (p.image) {
    prev.src = p.image;
    prev.style.display = 'block';
    prev.onerror = () => { prev.style.display = 'none'; };
  } else {
    prev.style.display = 'none';
  }
  openModal();
}

// ── Save product (add or update) ─────────────────────────────────────────────
function saveProduct() {
  const name     = document.getElementById('f-name').value.trim();
  const cat      = document.getElementById('f-cat').value;
  const price    = parseInt(document.getElementById('f-price').value);
  const image    = document.getElementById('f-image').value.trim();
  const desc     = document.getElementById('f-desc').value.trim();
  const featured = document.getElementById('f-featured').checked;
  const inStock  = document.getElementById('f-instock').checked;

  if (!name) { toast('Product name is required', 'error'); return; }
  if (!cat)  { toast('Please select a category', 'error'); return; }
  if (!price || price < 1) { toast('Enter a valid price', 'error'); return; }

  const data = { name, category: cat, price, image, description: desc, featured, inStock };

  if (editingId) {
    updateProduct(editingId, data);
    toast('✅ Product updated successfully!', 'success');
  } else {
    addProduct(data);
    toast('✅ Product added successfully!', 'success');
  }
  closeModal();
  loadTable();
}

// ── Image URL preview ─────────────────────────────────────────────────────────
function previewImage() {
  const url  = document.getElementById('f-image').value.trim();
  const prev = document.getElementById('img-prev');
  if (url) {
    prev.src = url;
    prev.style.display = 'block';
    prev.onerror = () => { prev.style.display = 'none'; };
  } else {
    prev.style.display = 'none';
  }
}

// ── Modal helpers ─────────────────────────────────────────────────────────────
function openModal() {
  document.getElementById('prod-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('prod-modal').classList.remove('open');
  document.body.style.overflow = '';
  editingId = null;
}

// ── Login page logic ──────────────────────────────────────────────────────────
function initLogin() {
  if (isLoggedIn()) {
    window.location.href = 'admin/dashboard.html';
    return;
  }
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const u = document.getElementById('l-user').value.trim();
    const p = document.getElementById('l-pass').value;
    const err = document.getElementById('login-err');
    if (doLogin(u, p)) {
      window.location.href = 'admin/dashboard.html';
    } else {
      err.style.display = 'block';
      err.textContent = '⚠ Incorrect username or password. Please try again.';
    }
  });
}

// ── Dashboard initializer ─────────────────────────────────────────────────────
function initDashboard() {
  guardAdmin();
  loadTable();

  // Search and filter listeners
  document.getElementById('search-input')?.addEventListener('input', loadTable);
  document.getElementById('filter-cat')?.addEventListener('change', loadTable);

  // Close modal on overlay click
  document.getElementById('prod-modal')?.addEventListener('click', e => {
    if (e.target.id === 'prod-modal') closeModal();
  });

  // Image URL input preview
  document.getElementById('f-image')?.addEventListener('input', previewImage);
}

// ── Reset all products to defaults ────────────────────────────────────────────
function resetToDefaults() {
  if (confirm('⚠ This will replace ALL products with the default demo products.\n\nAre you sure?')) {
    saveProducts(DEFAULT_PRODUCTS);
    loadTable();
    toast('Products reset to defaults', 'info');
  }
}
