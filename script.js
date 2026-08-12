const API_BASE = 'http://localhost:4000/api';

const PAYMENT_DESTS = {
  gpay: 'https://pay.google.com',
  phonepe: 'https://www.phonepe.com',
  paytm: 'https://www.paytm.com',
  netbanking: 'https://www.onlinesbi.co.in',
  cod: 'Cash on Delivery'
};

const localProducts = [
  { id: 'p1', name: 'Herbal Immunity Syrup', price: 450, category: 'Human Health', subcategory: 'Immunity', img: 'https://5.imimg.com/data5/SELLER/Default/2025/6/517712889/TM/ZU/HW/246811350/herbal-immunity-booster-syrup-500x500.jpg' },
  { id: 'p2', name: 'Aloe Vera Gel', price: 299, category: 'Personal Care', subcategory: 'Skin Care', img: 'https://www.healingpharma.in/wp-content/uploads/2022/03/Aloe-Vera-gel-1.jpg' },
  { id: 'p3', name: 'Bio-Organic Fertilizer', price: 1200, category: 'Organic Farming', subcategory: 'Fertilizers', img: 'https://www.trustbasket.com/cdn/shop/products/Bio.jpg?v=1659488894' },
  { id: 'p4', name: 'Cattle Growth Plus', price: 850, category: 'Cattle Feed', subcategory: 'Growth', img: 'https://www.holstein.in/assets/img/product/calf-growth-booster.png' },
  { id: 'p5', name: 'Ashwagandha Capsules', price: 550, category: 'Human Health', subcategory: 'Vitamins', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSFJyXbbJygERU-avq3AhJ4vv4ieohaexajSUmajobQQ&s' },
  { id: 'p6', name: 'Neem Face Wash', price: 180, category: 'Personal Care', subcategory: 'Skin Care', img: 'https://brawnherbals.com/cdn/shop/files/Product_96fde98e-0172-4303-af90-5473551d09cb.webp?v=17557657060' },
  { id: 'p7', name: 'Crop Protector Spray', price: 600, category: 'Organic Farming', subcategory: 'Pest Control', img: 'https://m.media-amazon.com/images/I/61T8ojueoGL.jpg' },
  { id: 'p8', name: 'Calcium Feed Mix', price: 400, category: 'Cattle Feed', subcategory: 'Nutrition', img: 'https://m.media-amazon.com/images/I/61aLdJGmBvL.jpg' },
  { id: 'p9', name: 'Digestive Herbal Tea', price: 350, category: 'Human Health', subcategory: 'Digestion', img: 'https://brownliving.in/cdn/shop/files/digestive-tea-gut-health-herbal-tea-60g-ecotyl00062-ecotyl-5312054.jpg?v=1784178739' },
  { id: 'p10', name: 'Shikakai Shampoo', price: 250, category: 'Personal Care', subcategory: 'Hair Care', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp97PUk4ae26DuM--2n9exigaBOO7d46Qpi8SqG6dojA&s=10' },
  { id: 'p11', name: 'Soil Enricher Powder', price: 950, category: 'Organic Farming', subcategory: 'Soil Care', img: 'https://5.imimg.com/data5/AS/UR/TQ/SELLER-110556123/soil-enricher-500x500.jpg' },
  { id: 'p12', name: 'Milking Booster', price: 1100, category: 'Cattle Feed', subcategory: 'Dairy Health', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgyVBA4Be9psWN7JtQf4yoH7YfsUtHW8GyevTBrYXqkA&s=10' },
  { id: 'p13', name: 'Tulsi Cough Drops', price: 120, category: 'Human Health', subcategory: 'Pain Relief', img: 'https://m.media-amazon.com/images/I/71Q0Ow2k4cL._AC_UF1000,1000_QL80_.jpg' },
  { id: 'p14', name: 'Turmeric Beauty Soap', price: 90, category: 'Personal Care', subcategory: 'Bath & Body', img: 'https://m.media-amazon.com/images/I/61j-oNvbMzL._AC_UF1000,1000_QL80_.jpg' },
  { id: 'p15', name: 'Pest Control Herbal', price: 450, category: 'Organic Farming', subcategory: 'Pest Control', img: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSkSsJKIXlBo0Q8GxK0K299nVLkjsBzHInj54HE2AxzS8R-FMpdmMao1tewGWfxD0Z55cKLbbdzsi2l-WIubL99MMR1z3SNmuCOam0Yh_RpQtgbFVK04owciEsWepB4QAt2IGXSCw&usqp=CAc' },
  { id: 'p16', name: 'Energy Drink Powder', price: 500, category: 'Human Health', subcategory: 'Vitamins', img: 'https://m.media-amazon.com/images/I/7150CycqYFL._AC_UF894,1000_QL80_.jpg' },
  { id: 'p17', name: 'Rose Water Spray', price: 150, category: 'Personal Care', subcategory: 'Skin Care', img: 'https://m.media-amazon.com/images/I/71-674rpyBL.jpg' },
  { id: 'p18', name: 'Fungal Cure Spray', price: 350, category: 'Organic Farming', subcategory: 'Seed Care', img: 'https://m.media-amazon.com/images/I/61HnkTJau9L.jpg' },
  { id: 'p19', name: 'Nutri-Feed Block', price: 700, category: 'Cattle Feed', subcategory: 'Minerals', img: 'https://agribegri.com/_next/image?url=https%3A%2F%2Fdujjhct8zer0r.cloudfront.net%2Fmedia%2Fprod_image%2F245038081740731309.webp&w=1920&q=75' },
  { id: 'p20', name: 'Multivitamin Tablets', price: 900, category: 'Human Health', subcategory: 'Vitamins', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLzATvg8YysVcelwCNNUCu69_sU5cgNTPpQsBbRxlJAQ&s' }
];

let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
let availableProducts = [];

const apiFetch = async (endpoint, options = {}) => {
  const config = {
    method: options.method || 'GET',
    headers: { 'Content-Type': 'application/json' },
    ...options
  };
  if (options.body && typeof options.body !== 'string') {
    config.body = JSON.stringify(options.body);
  }
  const response = await fetch(`${API_BASE}${endpoint}`, config);
  return response;
};

const setCurrentUser = user => {
  currentUser = user;
  localStorage.setItem('currentUser', JSON.stringify(user));
};

const clearCurrentUser = () => {
  currentUser = null;
  localStorage.removeItem('currentUser');
};

const saveCart = () => localStorage.setItem('cart', JSON.stringify(cart));
const saveWishlist = () => localStorage.setItem('wishlist', JSON.stringify(wishlist));
const savePendingAction = action => localStorage.setItem('pendingAction', JSON.stringify(action));
const clearPendingAction = () => localStorage.removeItem('pendingAction');

const requireAuth = action => {
  if (!currentUser) {
    if (action) savePendingAction(action);
    window.location.href = 'login.html';
    return false;
  }
  return true;
};

const updateCartCount = () => {
  document.querySelectorAll('.cart-count, #cart-count').forEach(el => { el.innerText = cart.length; });
};

const updateWishlistCount = () => {
  document.querySelectorAll('.wish-count, #wish-count').forEach(el => { el.innerText = wishlist.length; });
};

const renderAuthLink = () => {
  document.querySelectorAll('#auth-link, .auth-link').forEach(link => {
    if (currentUser) {
      link.innerHTML = `<i class="far fa-user"></i> Hi, ${currentUser.fullName || currentUser.email}`;
      link.href = 'profile.html';
    } else {
      link.innerHTML = `<i class="far fa-user"></i> Log In / Register`;
      link.href = 'login.html';
    }
  });
};

const enableAuthButton = (button, inputs) => {
  if (!button || !inputs) return;
  const update = () => {
    button.disabled = !inputs.every(input => input && input.value.trim().length > 0);
  };
  inputs.forEach(input => input && input.addEventListener('input', update));
  update();
};

const handlePendingAction = async () => {
  if (!currentUser) return;
  const pending = JSON.parse(localStorage.getItem('pendingAction') || 'null');
  if (!pending) return;
  clearPendingAction();
  if (pending.type === 'addToCart') {
    await addToCart(pending.productId, true);
    alert('Item was added after login. You can continue shopping.');
    return false;
  }
  if (pending.type === 'buyNow') {
    await addToCart(pending.productId, true);
    window.location.href = 'cart.html';
    return true;
  }
  if (pending.type === 'checkout') {
    window.location.href = 'cart.html';
    return true;
  }
};

const fetchProducts = async () => {
  try {
    const response = await apiFetch('/products');
    if (!response.ok) throw new Error('Backend unavailable');
    const products = await response.json();
    return products.length ? products : localProducts;
  } catch (err) {
    return [...localProducts];
  }
};

const productCardHtml = product => {
  return `
    <div class="item-card">
      <img src="${product.img}" alt="${product.name}">
      <h4>${product.name}</h4>
      <div class="price">₹${product.price}</div>
      <p class="product-meta">${product.category} • ${product.subcategory}</p>
      <div class="card-btns">
        <button class="add-btn" onclick="addToCart('${product.id}')">Add to Cart</button>
        <button class="buy-btn" onclick="buyNow('${product.id}')">Buy Now</button>
        <button class="add-btn" onclick="addToWishlist('${product.id}')">Wishlist</button>
      </div>
    </div>
  `;
};

const renderProducts = products => {
  const container = document.getElementById('product-container');
  if (!container) return;
  container.innerHTML = products.map(product => productCardHtml(product)).join('');
};

const loadHomePage = async () => {
  availableProducts = await fetchProducts();
  const container = document.getElementById('product-container');
  if (!container) return;
  container.innerHTML = availableProducts.slice(0, 5).map(product => productCardHtml(product)).join('');
};

const loadProductsPage = async () => {
  availableProducts = await fetchProducts();
  renderProducts(availableProducts.slice(5));
};

const loadCartPage = () => {
  renderCartItems();
};

const loadContactPage = () => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const phone = document.getElementById('contact-phone').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    if (!name || !email || !phone || !message) return alert('Please fill all fields.');
    const response = await apiFetch('/contact', { method: 'POST', body: { name, email, message } });
    if (response.ok) {
      alert('Message sent successfully.');
      form.reset();
    } else {
      const result = await response.json();
      alert(result.error || 'Unable to send message.');
    }
  });
};

const loadProfilePage = async () => {
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }
  const welcome = document.getElementById('profile-welcome');
  const emailLine = document.getElementById('profile-email');
  if (welcome) welcome.innerText = `Welcome, ${currentUser.fullName || currentUser.email}`;
  if (emailLine) emailLine.innerText = currentUser.email || '';
  const historyList = document.getElementById('order-history');
  if (!historyList) return;
  const response = await apiFetch(`/users/${currentUser.id}`);
  if (!response.ok) {
    historyList.innerHTML = '<p>Unable to load history.</p>';
    return;
  }
  const result = await response.json();
  if (!result.history || !result.history.length) {
    historyList.innerHTML = '<p>No order history available.</p>';
    return;
  }
  historyList.innerHTML = result.history.slice().reverse().map(order => `
    <div class="history-card">
      <p><strong>Order ID:</strong> ${order.id}</p>
      <p><strong>Amount:</strong> ₹${order.amount}</p>
      <p><strong>Payment:</strong> ${order.paymentMethod} (${order.paymentStatus})</p>
      <p><strong>Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
    </div>
  `).join('');
};

const addToCart = async (productId, skipAuth = false) => {
  if (!skipAuth && !requireAuth({ type: 'addToCart', productId })) return;
  const product = availableProducts.find(p => p.id === productId) || localProducts.find(p => p.id === productId);
  if (!product) return alert('Product not found.');
  cart.push(product);
  saveCart();
  updateCartCount();
  if (document.getElementById('cart-items-list')) renderCartItems();
};

const removeFromCart = productId => {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCartItems();
  updateCartCount();
};

const buyNow = (productId, skipAuth = false) => {
  if (!skipAuth && !requireAuth({ type: 'buyNow', productId })) return;
  addToCart(productId, true);
  window.location.href = 'cart.html';
};

const addToWishlist = productId => {
  const product = availableProducts.find(p => p.id === productId) || localProducts.find(p => p.id === productId);
  if (!product) return alert('Product not found.');
  if (!wishlist.some(item => item.id === productId)) {
    wishlist.push(product);
    saveWishlist();
    updateWishlistCount();
  }
};

const renderWishlistItems = () => {
  const list = document.getElementById('wishlist-items-list');
  if (!list) return;
  if (!wishlist.length) {
    list.innerHTML = '<p>Your wishlist is empty.</p>';
    return;
  }
  list.innerHTML = wishlist.map(item => `
    <div class="wishlist-item">
      <div><strong>${item.name}</strong> ₹${item.price}</div>
      <div class="wishlist-actions">
        <button class="add-btn" onclick="buyNow('${item.id}')">Buy Now</button>
        <button class="add-btn" onclick="removeFromWishlist('${item.id}')">Remove</button>
      </div>
    </div>
  `).join('');
};

const openWishlist = () => {
  const modal = document.getElementById('wishlist-modal');
  if (!modal) return;
  modal.style.display = 'block';
  renderWishlistItems();
};

const closeWishlist = () => {
  const modal = document.getElementById('wishlist-modal');
  if (modal) modal.style.display = 'none';
};

const removeFromWishlist = productId => {
  wishlist = wishlist.filter(item => item.id !== productId);
  saveWishlist();
  renderWishlistItems();
  updateWishlistCount();
};

const renderCartItems = () => {
  const list = document.getElementById('cart-items-list');
  const count = document.getElementById('cart-count');
  const total = document.getElementById('cart-total-price');
  if (!list || !count || !total) return;
  let amount = 0;
  if (!cart.length) {
    list.innerHTML = '<p>Your cart is empty. Add products from the Products page.</p>';
    count.innerText = '0';
    total.innerText = '0';
    return;
  }
  list.innerHTML = cart.map(item => {
    amount += item.price;
    return `
      <div class="cart-item-full">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>
        <button class="remove-cart" onclick="removeFromCart('${item.id}')">&times;</button>
      </div>
    `;
  }).join('');
  count.innerText = cart.length;
  total.innerText = amount;
};

const openPayment = () => {
  if (!cart.length) return alert('Cart is empty.');
  if (!requireAuth({ type: 'checkout' })) return;
  const modal = document.getElementById('payment-modal');
  if (!modal) return;
  modal.style.display = 'block';
  updatePaymentPreview();
};

const closePayment = () => {
  const modal = document.getElementById('payment-modal');
  if (modal) modal.style.display = 'none';
};

const updatePaymentPreview = () => {
  const selected = document.querySelector('input[name="pay"]:checked');
  const preview = document.getElementById('payment-preview');
  const qrArea = document.getElementById('qr-code-area');
  if (!preview || !qrArea) return;
  const option = selected ? selected.value : '';
  if (!option) {
    preview.innerText = 'Choose a payment option to see the next steps.';
    qrArea.innerHTML = '';
    return;
  }
  if (option === 'cod') {
    preview.innerText = 'Cash on Delivery selected. Confirm to place your order.';
    qrArea.innerHTML = '<p class="small-text">No QR code needed for COD.</p>';
    return;
  }
  preview.innerText = `Scan the QR code or continue to ${option.toUpperCase()} to pay.`;
  const upiLink = `upi://pay?pa=yogavahi@okhdfcbank&pn=Yogavahi+Enterprises&tn=Order+Payment`;
  qrArea.innerHTML = `
    <img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}" alt="${option} QR code">
    <p><a href="${PAYMENT_DESTS[option]}" target="_blank" class="pay-link">Open ${option.toUpperCase()}</a></p>
  `;
};

const startRazorpayCheckout = async () => {
  const selected = document.querySelector('input[name="pay"]:checked');
  if (!selected) return alert('Select a payment method.');
  const option = selected.value;
  if (option === 'cod') {
    await submitOrder('Cash on Delivery', 'Pending');
    alert('Order placed with Cash on Delivery.');
    return;
  }
  window.open(PAYMENT_DESTS[option], '_blank');
  await submitOrder(option.toUpperCase(), 'Paid');
  alert('Order recorded as paid.');
};

const submitOrder = async (paymentMethod, paymentStatus) => {
  if (!currentUser) return alert('Please login first.');
  const response = await apiFetch('/orders', {
    method: 'POST',
    body: {
      userId: currentUser.id,
      items: cart,
      amount: cart.reduce((sum, item) => sum + item.price, 0),
      paymentMethod,
      paymentStatus
    }
  });
  if (!response.ok) {
    const result = await response.json();
    alert(result.error || 'Unable to place order.');
    return;
  }
  cart = [];
  saveCart();
  updateCartCount();
  renderCartItems();
  closePayment();
};

const loginUser = async () => {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  if (!email || !password) return alert('Enter email address and password.');
  const response = await apiFetch('/login', { method: 'POST', body: { email, password } });
  if (!response.ok) {
    const result = await response.json();
    return alert(result.error || 'Login failed.');
  }
  const user = await response.json();
  setCurrentUser(user);
  renderAuthLink();
  const actionHandled = await handlePendingAction();
  if (!actionHandled) window.location.href = 'profile.html';
};

const registerUser = async () => {
  const fullName = document.getElementById('register-fullname').value.trim();
  const email = document.getElementById('register-email').value.trim();
  const password = document.getElementById('register-password').value;
  const confirmPassword = document.getElementById('register-confirm-password').value;
  if (!fullName || !email || !password || !confirmPassword) return alert('Enter all registration fields.');
  if (password !== confirmPassword) return alert('Passwords do not match.');
  const response = await apiFetch('/register', { method: 'POST', body: { fullName, email, password } });
  if (!response.ok) {
    const result = await response.json();
    return alert(result.error || 'Registration failed.');
  }
  const user = await response.json();
  setCurrentUser(user);
  renderAuthLink();
  const actionHandled = await handlePendingAction();
  if (!actionHandled) window.location.href = 'profile.html';
};

const logoutUser = () => {
  clearCurrentUser();
  renderAuthLink();
  window.location.href = 'index.html';
};

const filterByCategory = category => {
  const filtered = category ? availableProducts.filter(product => product.category === category) : availableProducts;
  renderProducts(filtered);
};

const filterByPrice = direction => {
  const sorted = [...availableProducts].sort((a, b) => direction === 'low' ? a.price - b.price : b.price - a.price);
  renderProducts(sorted);
};

const saveSearchState = (query, category, subcategory) => {
  localStorage.setItem('searchQuery', query);
  localStorage.setItem('searchCategory', category);
  localStorage.setItem('searchSubcategory', subcategory);
};

const loadSearchState = () => ({
  query: localStorage.getItem('searchQuery') || '',
  category: localStorage.getItem('searchCategory') || '',
  subcategory: localStorage.getItem('searchSubcategory') || ''
});

const applySearchInputs = ({ query, category, subcategory }) => {
  const queryInput = document.getElementById('search-input');
  const categoryInput = document.getElementById('main-cat');
  const subcategoryInput = document.getElementById('sub-cat');
  if (queryInput) queryInput.value = query;
  if (categoryInput) categoryInput.value = category;
  if (subcategoryInput) subcategoryInput.value = subcategory;
};

const searchProducts = () => {
  const query = document.getElementById('search-input')?.value.trim().toLowerCase() || '';
  const selectedCategory = document.getElementById('main-cat')?.value || '';
  const selectedSubcategory = document.getElementById('sub-cat')?.value || '';
  saveSearchState(query, selectedCategory, selectedSubcategory);
  if (!window.location.pathname.endsWith('products.html')) {
    window.location.href = 'products.html';
    return;
  }
  const results = availableProducts.filter(product => {
    const matchesQuery = !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query) || product.subcategory.toLowerCase().includes(query);
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    const matchesSubcategory = !selectedSubcategory || product.subcategory === selectedSubcategory;
    return matchesQuery && matchesCategory && matchesSubcategory;
  });
  renderProducts(results);
};

const startHeroSlider = () => {
  const slides = Array.from(document.querySelectorAll('.hero-slider .slide'));
  if (!slides.length) return;
  let index = 0;
  setInterval(() => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, 5000);
};

const populateSubcategories = () => {
  const category = document.getElementById('main-cat')?.value;
  const subcatSelect = document.getElementById('sub-cat');
  if (!subcatSelect) return;
  const subcategories = [...new Set(localProducts.filter(product => !category || product.category === category).map(product => product.subcategory))];
  subcatSelect.innerHTML = '<option value="">All Subcategories</option>' + subcategories.map(sub => `<option value="${sub}">${sub}</option>`).join('');
};

const toggleCart = () => {
  const sidebar = document.getElementById('cart-sidebar');
  if (!sidebar) return;
  sidebar.style.display = sidebar.style.display === 'block' ? 'none' : 'block';
  renderCartItems();
};

window.addEventListener('DOMContentLoaded', async () => {
  renderAuthLink();
  updateCartCount();
  updateWishlistCount();
  const path = window.location.pathname;
  if (path.endsWith('index.html') || path.endsWith('/') || path.endsWith('/Yogavahi site')) {
    await loadHomePage();
    startHeroSlider();
  }
  if (path.endsWith('products.html')) {
    await loadProductsPage();
    populateSubcategories();
  }
  if (path.endsWith('cart.html')) loadCartPage();
  if (path.endsWith('contact.html')) loadContactPage();
  if (path.endsWith('profile.html')) await loadProfilePage();
  if (document.getElementById('main-cat')) {
    populateSubcategories();
    applySearchInputs(loadSearchState());
  }
  if (path.endsWith('login.html')) {
    const form = document.getElementById('login-form');
    if (form) form.addEventListener('submit', event => { event.preventDefault(); loginUser(); });
    enableAuthButton(document.getElementById('login-button'), [document.getElementById('login-email'), document.getElementById('login-password')]);
  }
  if (path.endsWith('register.html')) {
    const form = document.getElementById('register-form');
    if (form) form.addEventListener('submit', event => { event.preventDefault(); registerUser(); });
    enableAuthButton(document.getElementById('register-button'), [
      document.getElementById('register-fullname'),
      document.getElementById('register-email'),
      document.getElementById('register-password'),
      document.getElementById('register-confirm-password')
    ]);
  }
  if (path.endsWith('products.html')) {
    const state = loadSearchState();
    if (state.query || state.category || state.subcategory) {
      applySearchInputs(state);
      searchProducts();
    }
  }
  await handlePendingAction();
});

window.addToCart = addToCart;
window.buyNow = buyNow;
window.addToWishlist = addToWishlist;
window.openWishlist = openWishlist;
window.closeWishlist = closeWishlist;
window.removeFromCart = removeFromCart;
window.openPayment = openPayment;
window.closePayment = closePayment;
window.updatePaymentPreview = updatePaymentPreview;
window.startRazorpayCheckout = startRazorpayCheckout;
window.logoutUser = logoutUser;
window.loginUser = loginUser;
window.registerUser = registerUser;
window.filterByCategory = filterByCategory;
window.filterByPrice = filterByPrice;
window.searchProducts = searchProducts;
window.populateSubcategories = populateSubcategories;
window.toggleCart = toggleCart;
