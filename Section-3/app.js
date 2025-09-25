const PRODUCTS = [
  {
    id: 'p1',
    name: 'Modern Laptop',
    price: 999.99,
    img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    alt: 'A modern laptop on a desk'
  },
  {
    id: 'p2',
    name: 'Smartphone with Headphones',
    price: 199.99,
    img: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    alt: 'A smartphone and wireless headphones'
  },
  {
    id: 'p3',
    name: 'Fitness Smartwatch',
    price: 149.99,
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    alt: 'A person wearing a smartwatch'
  },
  {
    id: 'p4',
    name: 'Wireless Earbuds',
    price: 79.99,
    img: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    alt: 'Wireless earbuds in a charging case'
  },
  {
    id: 'p5',
    name: 'Gaming Console Controller',
    price: 499.99,
    img: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    alt: 'A gaming console controller'
  }
];


// DOM references
const productList = document.getElementById('productList');
const cartToggle = document.getElementById('cartToggle');
const cartDiv = document.getElementById('cart');
const cartItemsDiv = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCount = document.getElementById('cartCount');
const closeCartBtn = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');

// Cart state (load from localStorage)
let cart = JSON.parse(localStorage.getItem('cart_v1') || '[]');

// Helper: format price
function formatPrice(v){
  return '$' + Number(v).toFixed(2);
}

// Render product cards
function renderProducts(){
  productList.innerHTML = '';
  PRODUCTS.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img loading="lazy" src="${p.img}" alt="${p.alt}">
      <h3 class="title">${p.name}</h3>
      <div class="price">${formatPrice(p.price)}</div>
      <div class="actions">
        <button class="btn" data-action="view" data-id="${p.id}">View</button>
        <button class="btn primary" data-action="add" data-id="${p.id}">Add to Cart</button>
      </div>
    `;
    productList.appendChild(card);
  });
}

// Save cart to localStorage
function saveCart(){
  localStorage.setItem('cart_v1', JSON.stringify(cart));
}

// Add product to cart
function addToCart(productId, qty = 1){
  const prod = PRODUCTS.find(p => p.id === productId);
  if(!prod) return;
  const existing = cart.find(i => i.id === productId);
  if(existing) existing.qty += qty;
  else cart.push({ id: prod.id, name: prod.name, price: prod.price, qty });
  saveCart();
  renderCart();
}

// Remove product from cart
function removeFromCart(productId){
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
}

// Change quantity
function changeQty(productId, delta){
  const item = cart.find(i => i.id === productId);
  if(!item) return;
  item.qty += delta;
  if(item.qty < 1) item.qty = 1;
  saveCart();
  renderCart();
}

// Clear cart
function clearCart(){
  cart = [];
  saveCart();
  renderCart();
}

// Get total cart value
function getCartTotal(){
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Render cart
function renderCart(){
  cartItemsDiv.innerHTML = '';
  if(cart.length === 0){
    cartItemsDiv.innerHTML = '<div aria-live="polite">Your cart is empty</div>';
  } else {
    cart.forEach(item => {
      const el = document.createElement('div');
      el.className = 'cart-item';
      const productImg = PRODUCTS.find(p => p.id === item.id)?.img || '';
      el.innerHTML = `
        <img src="${productImg}" alt="${item.name}" loading="lazy">
        <div class="meta">
          <div class="name">${item.name}</div>
          <div class="price">${formatPrice(item.price)} • x ${item.qty}</div>
          <div class="qty-controls">
            <button aria-label="Decrease quantity" data-action="dec" data-id="${item.id}">-</button>
            <span>${item.qty}</span>
            <button aria-label="Increase quantity" data-action="inc" data-id="${item.id}">+</button>
            <button aria-label="Remove item" class="btn ghost" data-action="remove" data-id="${item.id}" style="margin-left:.5rem">Remove</button>
          </div>
        </div>
      `;
      cartItemsDiv.appendChild(el);
    });
  }
  cartTotalEl.textContent = formatPrice(getCartTotal());
  cartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

// Event delegation for product actions
productList.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  if(action === 'add') addToCart(id);
  if(action === 'view') alert('Product quick view: ' + id);
});

// Cart controls
cartItemsDiv.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if(!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;
  if(action === 'inc') changeQty(id, 1);
  if(action === 'dec') changeQty(id, -1);
  if(action === 'remove') removeFromCart(id);
});

// Cart toggle
cartToggle.addEventListener('click', () => {
  const isOpen = cartDiv.classList.toggle('open');
  cartDiv.setAttribute('aria-hidden', !isOpen);
  cartToggle.setAttribute('aria-expanded', isOpen);
});
closeCartBtn.addEventListener('click', () => cartDiv.classList.remove('open'));
clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', () => {
  if(cart.length === 0) return alert('Your cart is empty');
  alert('Checkout simulated. Total: ' + formatPrice(getCartTotal()));
  clearCart();
});

// Initialize
renderProducts();
renderCart();
document.getElementById('year').textContent = new Date().getFullYear();
