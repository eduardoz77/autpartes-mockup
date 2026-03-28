const products = [
  { name: 'Pastilla de freno Bosch BP-220', price: 189, sku: 'BOS-BP220', oem: '04465-YZZR7', compatibility: 'Toyota Corolla 2019-2022' },
  { name: 'Filtro de aceite Mann W75/3', price: 39, sku: 'MAN-W753', oem: '90915-YZZD3', compatibility: 'Toyota Yaris 2018-2023' },
  { name: 'Amortiguador KYB Excel-G', price: 219, sku: 'KYB-334420', oem: '48520-09R10', compatibility: 'Hyundai Accent 2020-2023' },
  { name: 'Bujía NGK Iridium IX', price: 70, sku: 'NGK-IX7', oem: '90919-01253', compatibility: 'Kia Rio 2017-2022' }
];

const views = document.querySelectorAll('.view');
const navButtons = document.querySelectorAll('[data-view]');
const productGrid = document.getElementById('product-grid');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const estimatedTotal = document.getElementById('estimated-total');
let cart = [];

function renderProducts() {
  productGrid.innerHTML = products.map((product, index) => `
    <article class="card product-card">
      <div class="mock-image">Producto ${index + 1}</div>
      <span class="badge">Stock disponible</span>
      <h4>${product.name}</h4>
      <p class="price">S/ ${product.price.toFixed(2)}</p>
      <div class="product-meta">
        <span><strong>SKU:</strong> ${product.sku}</span>
        <span><strong>OEM:</strong> ${product.oem}</span>
        <span><strong>Compatibilidad:</strong> ${product.compatibility}</span>
      </div>
      <div class="actions-inline">
        <button class="primary-btn add-product" data-product="${product.name}">Reservar</button>
        <button class="secondary-btn">Ver detalle</button>
      </div>
    </article>
  `).join('');
  bindAddButtons();
}

function bindAddButtons() {
  document.querySelectorAll('.add-product').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const product = products[idx] || products[0];
      cart.push(product);
      renderCart();
      showView('request-cart');
    });
  });
}

function renderCart() {
  cartCount.textContent = cart.length;
  if (!cart.length) {
    cartItems.innerHTML = '<div class="cart-item"><div><strong>No hay productos aún</strong><p>Agrega autopartes desde el catálogo.</p></div></div>';
    estimatedTotal.textContent = 'S/ 0.00';
    return;
  }

  cartItems.innerHTML = cart.map((product, index) => `
    <div class="cart-item">
      <div>
        <strong>${product.name}</strong>
        <p>${product.compatibility}</p>
        <small>SKU: ${product.sku}</small>
      </div>
      <div>
        <strong>S/ ${product.price.toFixed(2)}</strong><br/>
        <button class="text-btn" onclick="removeCartItem(${index})">Quitar</button>
      </div>
    </div>
  `).join('');
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  estimatedTotal.textContent = `S/ ${total.toFixed(2)}`;
}

window.removeCartItem = function(index) {
  cart.splice(index, 1);
  renderCart();
}

function showView(viewId) {
  views.forEach(v => v.classList.toggle('active', v.id === viewId));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewId));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.view) showView(btn.dataset.view);
  });
});

document.getElementById('submit-request').addEventListener('click', () => {
  alert('Mockup: solicitud enviada. El pedido pasa a estado SOLICITADO.');
  showView('tracking');
});

renderProducts();
renderCart();
