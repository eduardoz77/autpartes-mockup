const adminViews = document.querySelectorAll('.view');
const links = document.querySelectorAll('[data-view]');

function openView(id) {
  adminViews.forEach(v => v.classList.toggle('active', v.id === id));
  document.querySelectorAll('.side-link').forEach(link => link.classList.toggle('active', link.dataset.view === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

links.forEach(link => {
  if (link.dataset.view) {
    link.addEventListener('click', () => openView(link.dataset.view));
  }
});

const posCatalog = [
  { sku: 'BOS-BP220', name: 'Pastilla de freno Bosch BP-220', oem: '04465-YZZR7', compatibility: 'Toyota Corolla 2019-2022', price: 189.00, stock: 10 },
  { sku: 'MAN-W753', name: 'Filtro de aceite Mann W75/3', oem: '90915-YZZD3', compatibility: 'Toyota Yaris 2018-2023', price: 39.00, stock: 32 },
  { sku: 'NGK-IX7', name: 'Bujía NGK Iridium IX', oem: '90919-01253', compatibility: 'Kia Rio 2017-2022', price: 70.00, stock: 14 },
  { sku: 'KYB-334420', name: 'Amortiguador KYB Excel-G', oem: '48520-09R10', compatibility: 'Hyundai Accent 2020-2023', price: 219.00, stock: 6 }
];

const posProducts = document.getElementById('pos-products');
const posSearch = document.getElementById('pos-search');
const posFilter = document.getElementById('pos-filter');
const posItems = document.getElementById('pos-items');
const posTable = document.getElementById('pos-table');
const posEmpty = document.getElementById('pos-empty');
const posSubtotal = document.getElementById('pos-subtotal');
const posTax = document.getElementById('pos-tax');
const posTotal = document.getElementById('pos-total');

let posCart = [
  { sku: 'BOS-BP220', name: 'Pastilla de freno Bosch BP-220', price: 189.00, qty: 1 },
  { sku: 'MAN-W753', name: 'Filtro de aceite Mann W75/3', price: 39.00, qty: 1 }
];

function formatMoney(n) {
  return `S/ ${n.toFixed(2)}`;
}

function renderCatalog() {
  if (!posProducts) return;
  const q = (posSearch?.value || '').toLowerCase().trim();
  const filtered = posCatalog.filter(p => {
    const hay = `${p.sku} ${p.name} ${p.oem} ${p.compatibility}`.toLowerCase();
    return hay.includes(q);
  });

  posProducts.innerHTML = filtered.map((p, idx) => `
    <div class="selector-card">
      <strong>${p.name}</strong>
      <div class="selector-meta">
        <span>SKU: ${p.sku}</span>
        <span>OEM: ${p.oem}</span>
        <span>${p.compatibility}</span>
        <span>Stock: ${p.stock}</span>
      </div>
      <div class="section-row">
        <strong>${formatMoney(p.price)}</strong>
        <button class="selector-add" type="button" data-add="${p.sku}">Agregar</button>
      </div>
    </div>
  `).join('') || '<div class="empty-box">No hay coincidencias para la búsqueda actual.</div>';

  document.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => addToPos(btn.dataset.add));
  });
}

function addToPos(sku) {
  const found = posCatalog.find(p => p.sku === sku);
  if (!found) return;
  const inCart = posCart.find(i => i.sku === sku);
  if (inCart) {
    inCart.qty += 1;
  } else {
    posCart.push({ sku: found.sku, name: found.name, price: found.price, qty: 1 });
  }
  renderPosCart();
}

function changeQty(sku, delta) {
  const item = posCart.find(i => i.sku === sku);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    posCart = posCart.filter(i => i.sku !== sku);
  }
  renderPosCart();
}

function removePosItem(sku) {
  posCart = posCart.filter(i => i.sku !== sku);
  renderPosCart();
}

function renderPosCart() {
  if (!posItems) return;
  if (!posCart.length) {
    posTable.classList.add('hidden');
    posEmpty.classList.remove('hidden');
    posSubtotal.textContent = formatMoney(0);
    posTax.textContent = formatMoney(0);
    posTotal.textContent = formatMoney(0);
    return;
  }

  posTable.classList.remove('hidden');
  posEmpty.classList.add('hidden');

  posItems.innerHTML = posCart.map(i => {
    const subtotal = i.qty * i.price;
    return `
      <tr>
        <td>${i.sku}</td>
        <td>${i.name}</td>
        <td>
          <div class="actions-inline">
            <button class="secondary-btn small" type="button" onclick="changeQty('${i.sku}', -1)">-</button>
            <span class="qty-pill">${i.qty}</span>
            <button class="secondary-btn small" type="button" onclick="changeQty('${i.sku}', 1)">+</button>
          </div>
        </td>
        <td>${formatMoney(i.price)}</td>
        <td>${formatMoney(subtotal)}</td>
        <td><button class="text-btn" type="button" onclick="removePosItem('${i.sku}')">Quitar</button></td>
      </tr>
    `;
  }).join('');

  const subtotal = posCart.reduce((sum, i) => sum + i.qty * i.price, 0);
  const tax = subtotal * 0.18;
  const total = subtotal;
  posSubtotal.textContent = formatMoney(subtotal);
  posTax.textContent = formatMoney(tax);
  posTotal.textContent = formatMoney(total);
}

window.changeQty = changeQty;
window.removePosItem = removePosItem;

posSearch?.addEventListener('input', renderCatalog);
document.getElementById('clear-search')?.addEventListener('click', () => {
  posSearch.value = '';
  renderCatalog();
});

renderCatalog();
renderPosCart();
