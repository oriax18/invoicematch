'use strict';

const productsBody = document.getElementById('products');
const linesBody = document.getElementById('lines');
const message = document.getElementById('message');
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
let products = [];

async function loadCatalog() {
  const response = await fetch('/api/catalog');
  if (!response.ok) throw new Error('Could not load demo products');
  const payload = await response.json();
  products = payload.products;
  productsBody.innerHTML = products.map((product) => `
    <tr>
      <td class="product">${product.name}<small>${product.sku}</small></td>
      <td>${product.hsn} · ${product.gstPercent || ''}</td>
      <td class="money">${money.format(product.price)}</td>
      <td><input class="qty" type="number" min="0" max="1000" step="1" value="0" aria-label="Quantity for ${product.name}" data-id="${product.id}"></td>
    </tr>`).join('');
  productsBody.querySelectorAll('.qty').forEach((input) => input.addEventListener('input', updatePreview));
}

function selectedItems() {
  return Array.from(productsBody.querySelectorAll('.qty'))
    .map((input) => ({ id: input.dataset.id, qty: Number(input.value) }))
    .filter((item) => item.qty > 0);
}

function renderTotals(totals) {
  document.getElementById('subtotal').textContent = money.format(totals.subtotal);
  document.getElementById('discount').textContent = `−${money.format(totals.discount)}`;
  document.getElementById('taxable').textContent = money.format(totals.taxable);
  document.getElementById('cgst').textContent = money.format(totals.cgst);
  document.getElementById('sgst').textContent = money.format(totals.sgst);
  document.getElementById('total').textContent = money.format(totals.total);
  linesBody.innerHTML = totals.lines.map((line) => `
    <tr>
      <td>${line.name} × ${line.qty}</td>
      <td>${line.hsn} · ${line.gstPercent}%</td>
      <td class="money">${money.format(line.gross)}</td>
      <td class="money">−${money.format(line.discount)}</td>
      <td class="money">${money.format(line.tax)}</td>
    </tr>`).join('');
}

async function updatePreview() {
  const items = selectedItems();
  if (items.length === 0) {
    message.textContent = '';
    linesBody.innerHTML = '<tr><td colspan="5" class="empty">Choose quantities to preview the invoice.</td></tr>';
    renderTotals({ subtotal: 0, discount: 0, taxable: 0, cgst: 0, sgst: 0, total: 0, lines: [] });
    return;
  }
  try {
    const response = await fetch('/api/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, coupon: document.getElementById('coupon').value })
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || 'Preview failed');
    message.textContent = '';
    renderTotals(payload.totals);
  } catch (error) {
    message.textContent = error.message;
  }
}

document.getElementById('calculate').addEventListener('click', updatePreview);
document.getElementById('coupon').addEventListener('input', updatePreview);
loadCatalog().then(updatePreview).catch((error) => { message.textContent = error.message; });
