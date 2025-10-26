
const products = document.querySelectorAll('.product');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const subtotalEl = document.getElementById('cart-subtotal');
const discountEl = document.getElementById('cart-discount');
const totalEl = document.getElementById('cart-total');
const confirmBtn = document.getElementById('confirm-order');

const DISCOUNT_THRESHOLD = 50.0;
const DISCOUNT_RATE = 0.10;

let cart = [];

const money = n => '$' + Number(n).toFixed(2);

function findCartIndex(name){
  return cart.findIndex(it => it.name === name);
}

function updateCardBadges(){
  products.forEach(prod => {
    const name = prod.dataset.name;
    const badge = prod.querySelector('.qty-badge');
    const idx = findCartIndex(name);
    badge.textContent = idx >= 0 ? cart[idx].qty : '';
    badge.style.visibility = idx >= 0 ? 'visible' : 'hidden';
  });
}

function recalcTotals(){
  const subtotal = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const discount = subtotal >= DISCOUNT_THRESHOLD ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount;

  subtotalEl.textContent = money(subtotal);
  discountEl.textContent = discount > 0 ? `- ${money(discount)}` : '—';
  totalEl.textContent = money(total);

  cartCountEl.textContent = cart.reduce((s,i) => s + i.qty, 0);
  confirmBtn.disabled = cart.length === 0;
}

function renderCart(){
  cartItemsEl.innerHTML = '';
  if(cart.length === 0){
    const empty = document.createElement('li');
    empty.className = 'cart-item';
    empty.innerHTML = `<div class="left"><span class="name">No items yet</span><span class="meta">Add some desserts</span></div>`;
    cartItemsEl.appendChild(empty);
    subtotalEl.textContent = money(0); discountEl.textContent = '—'; totalEl.textContent = money(0);
    cartCountEl.textContent = 0;
    confirmBtn.disabled = true;
    updateCardBadges();
    return;
  }

  cart.forEach((it, idx) => {
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.dataset.idx = idx;

    li.innerHTML = `
      <div class="left">
        <span class="name">${it.name}</span>
        <span class="meta">${it.qty} x ${money(it.price)} </span>
      </div>
      <div class="controls">
        <button class="small-btn dec" data-idx="${idx}" aria-label="Decrease">−</button>
        <span style="min-width:36px;text-align:center">${it.qty}</span>
        <button class="small-btn inc" data-idx="${idx}" aria-label="Increase">+</button>
        <button class="small-btn remove" data-idx="${idx}" aria-label="Remove">✕</button>
      </div>
    `;
    cartItemsEl.appendChild(li);
  });

  recalcTotals();
  updateCardBadges();
}


function addProduct(name, price){
  const idx = findCartIndex(name);
  if(idx >= 0) cart[idx].qty += 1;
  else cart.push({ name, price: Number(price), qty: 1 });
  rend
function changeQty(idx, delta){
  if(idx < 0 || idx >= cart.length) return;
  cart[idx].qty += delta;
  if(cart[idx].qty <= 0) cart.splice(idx,1);
  renderCart();
}
function removeItem(idx){
  if(idx < 0 || idx >= cart.length) return;
  cart.splice(idx,1);
  renderCart();
}


products.forEach(prod => {
  const btn = prod.querySelector('.add-btn');
  const name = prod.dataset.name;
  const price = prod.dataset.price;
  const badge = prod.querySelector('.qty-badge');
  badge.style.visibility = 'hidden';
  btn.addEventListener('click', () => {
    addProduct(name, price);
    // brief btn animation
    btn.animate([{ transform:'scale(1)' }, { transform:'scale(0.96)' }, { transform:'scale(1)' }], { duration:160 });
  });
});


cartItemsEl.addEventListener('click', (ev) => {
  const btn = ev.target.closest('button');
  if(!btn) return;
  const idx = Number(btn.dataset.idx);
  if(btn.classList.contains('inc')) changeQty(idx, +1);
  else if(btn.classList.contains('dec')) changeQty(idx, -1);
  else if(btn.classList.contains('remove')) removeItem(idx);
});


confirmBtn.addEventListener('click', () => {
  const totalText = totalEl.textContent;
  const qty = cart.reduce((s,i) => s + i.qty, 0);
  alert(`Order confirmed!\nItems: ${qty}\nTotal: ${totalText}\n\nThank you!`);
  cart = [];
  renderCart();
});


renderCart();
