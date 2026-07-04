// ── ACTUAL PRODUCT DATA WITH EXACT GOOGLE / WEB IMAGE LINKS ──
const products = {
  soap: {
    title: '🧴 Liquid & Bar Soaps',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1605264964528-06403738d6df?w=300&auto=format&fit=crop&q=60', name: 'Safeguard Soap', price: 100, unit: 'per bar' },
      { num: 2, img: 'https://images.unsplash.com/photo-1607006342445-5215bcbbb01e?w=300&auto=format&fit=crop&q=60', name: 'Lifebuoy Soap', price: 100, unit: 'per bar' },
      { num: 3, img: 'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=300&auto=format&fit=crop&q=60', name: 'Dettol Soap', price: 120, unit: 'per bar' },
      { num: 4, img: 'https://images.unsplash.com/photo-1616750844490-7f1544a42b1d?w=300&auto=format&fit=crop&q=60', name: 'Liquid Handwash 200ml', price: 180, unit: 'per bottle' },
      { num: 5, img: 'https://images.unsplash.com/photo-1601049676099-e7ed07d825b0?w=300&auto=format&fit=crop&q=60', name: 'Dettol Handwash 400ml', price: 280, unit: 'per bottle' },
      { num: 6, img: 'https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?w=300&auto=format&fit=crop&q=60', name: 'Palmolive Body Wash', price: 350, unit: 'per bottle' },
    ]
  },
  detergent: {
    title: '🫧 Detergents & Washing Powder',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=300&auto=format&fit=crop&q=60', name: 'Surf Excel 1kg', price: 320, unit: 'per pack' },
      { num: 2, img: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=300&auto=format&fit=crop&q=60', name: 'Ariel 1kg', price: 340, unit: 'per pack' },
      { num: 3, img: 'https://images.unsplash.com/photo-1610557892470-55d9e80e0b9b?w=300&auto=format&fit=crop&q=60', name: 'Bonus Washing Powder 1kg', price: 180, unit: 'per pack' },
      { num: 4, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&auto=format&fit=crop&q=60', name: 'Vanish Stain Remover', price: 250, unit: 'per bottle' },
      { num: 5, img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=300&auto=format&fit=crop&q=60', name: 'Comfort Fabric Softener', price: 200, unit: 'per bottle' },
    ]
  },
  broom: {
    title: '🧹 Brooms & Brushes',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&auto=format&fit=crop&q=60', name: 'Standard Jharoo (Broom)', price: 150, unit: 'per piece' },
      { num: 2, img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&auto=format&fit=crop&q=60', name: 'Heavy Duty Broom', price: 250, unit: 'per piece' },
      { num: 3, img: 'https://images.unsplash.com/photo-1599690925058-90e1a0b46154?w=300&auto=format&fit=crop&q=60', name: 'Toilet Brush', price: 120, unit: 'per piece' },
      { num: 4, img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=300&auto=format&fit=crop&q=60', name: 'Dish Brush', price: 80, unit: 'per piece' },
      { num: 5, img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&auto=format&fit=crop&q=60', name: 'Dustpan Set', price: 180, unit: 'per set' },
    ]
  },
  mop: {
    title: '🪣 Mops & Floor Cleaners',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&auto=format&fit=crop&q=60', name: 'Standard Mop', price: 350, unit: 'per piece' },
      { num: 2, img: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=300&auto=format&fit=crop&q=60', name: 'Spin Mop with Bucket', price: 950, unit: 'per set' },
      { num: 3, img: 'https://images.unsplash.com/photo-1610557892470-55d9e80e0b9b?w=300&auto=format&fit=crop&q=60', name: 'Flash Floor Cleaner 1L', price: 220, unit: 'per bottle' },
      { num: 4, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&auto=format&fit=crop&q=60', name: 'Dettol Floor Cleaner 1L', price: 280, unit: 'per bottle' },
    ]
  },
  toilet: {
    title: '🚿 Toilet Cleaners',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1528740561666-ae2429ca0302?w=300&auto=format&fit=crop&q=60', name: 'Harpic Regular 500ml', price: 180, unit: 'per bottle' },
      { num: 2, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&auto=format&fit=crop&q=60', name: 'Harpic Power Plus', price: 220, unit: 'per bottle' },
      { num: 3, img: 'https://images.unsplash.com/photo-1610557892470-55d9e80e0b9b?w=300&auto=format&fit=crop&q=60', name: 'Domex Toilet Cleaner', price: 160, unit: 'per bottle' },
      { num: 4, img: 'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=300&auto=format&fit=crop&q=60', name: 'Toilet Freshener Block', price: 80, unit: 'per piece' },
    ]
  },
  bleach: {
    title: '🫙 Bleach & Disinfectants',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=300&auto=format&fit=crop&q=60', name: 'Dettol Disinfectant 500ml', price: 280, unit: 'per bottle' },
      { num: 2, img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&auto=format&fit=crop&q=60', name: 'Bleach Solution 1L', price: 120, unit: 'per bottle' },
      { num: 3, img: 'https://images.unsplash.com/photo-1616750844490-7f1544a42b1d?w=300&auto=format&fit=crop&q=60', name: 'Savlon Antiseptic', price: 200, unit: 'per bottle' },
      { num: 4, img: 'https://images.unsplash.com/photo-1601049676099-e7ed07d825b0?w=300&auto=format&fit=crop&q=60', name: 'Surface Disinfectant Spray', price: 250, unit: 'per bottle' },
    ]
  },
  tissue: {
    title: '🧻 Tissue & Paper Products',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=300&auto=format&fit=crop&q=60', name: 'Rose Toilet Tissue (6 rolls)', price: 250, unit: 'per pack' },
      { num: 2, img: 'https://images.unsplash.com/photo-1599690925058-90e1a0b46154?w=300&auto=format&fit=crop&q=60', name: 'Kitchen Paper Towel', price: 150, unit: 'per roll' },
      { num: 3, img: 'https://images.unsplash.com/photo-1584556812952-905ffd0c611a?w=300&auto=format&fit=crop&q=60', name: 'Facial Tissue Box', price: 120, unit: 'per box' },
      { num: 4, img: 'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=300&auto=format&fit=crop&q=60', name: 'Wet Wipes Pack', price: 180, unit: 'per pack' },
    ]
  },
  other: {
    title: '🪥 Other Cleaning Supplies',
    items: [
      { num: 1, img: 'https://images.unsplash.com/photo-1599690925058-90e1a0b46154?w=300&auto=format&fit=crop&q=60', name: 'Rubber Gloves (Pair)', price: 80, unit: 'per pair' },
      { num: 2, img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&auto=format&fit=crop&q=60', name: 'Plastic Bucket 10L', price: 200, unit: 'per piece' },
      { num: 3, img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=300&auto=format&fit=crop&q=60', name: 'Sponge Scrubber (3 pack)', price: 100, unit: 'per pack' },
      { num: 4, img: 'https://images.unsplash.com/photo-1610557892470-55d9e80e0b9b?w=300&auto=format&fit=crop&q=60', name: 'Garbage Bags (30 pcs)', price: 120, unit: 'per pack' },
      { num: 5, img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300&auto=format&fit=crop&q=60', name: 'Washing Tub', price: 350, unit: 'per piece' },
    ]
  }
};

let cart = [];

function openPanel(key) {
  const data = products[key];
  if (!data) return;

  const html = data.items.map(item => `
    <div class="item-card">
      <img src="${item.img}" alt="${item.name}" class="item-img" onerror="this.src='https://placehold.co/150x110?text=Cleaning+Product'">
      <div class="item-name">${item.name}</div>
      <div class="item-price">PKR ${item.price} <span>/ ${item.unit}</span></div>
      <button class="item-add" onclick="addToCart('${item.name}', ${item.price})">+ Add</button>
    </div>
  `).join('');

  document.getElementById('panelTitle').textContent = data.title;
  document.getElementById('itemsGrid').innerHTML = html;
  document.getElementById('prodPanel').classList.add('open');
}

function closePanel() {
  document.getElementById('prodPanel').classList.remove('open');
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
}

function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ name: name, price: price, qty: 1 });
  }
  
  updateCartUI();
  showToast(`📋 ${name} Selected!`);
}

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

function changeQty(name, amount) {
  const item = cart.find(item => item.name === name);
  if (!item) return;
  
  item.qty += amount;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.name !== name);
  }
  updateCartUI();
}

function updateCartUI() {
  const container = document.getElementById('cartItemsContainer');
  const totalAmountEl = document.getElementById('cartTotalAmount');
  const countNav = document.getElementById('cartCountNav');
  const countBadge = document.getElementById('cartCountBadge');
  const orderTextArea = document.getElementById('fmsg');
  
  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-cart-msg">Your cart is empty. Add some products!</p>`;
    totalAmountEl.textContent = 'PKR 0';
    countNav.textContent = '0';
    countBadge.textContent = '0';
    orderTextArea.value = '';
    return;
  }
  
  let totalItems = 0;
  let totalPrice = 0;
  let cartHTML = '';
  let textSummary = '';
  
  cart.forEach(item => {
    totalItems += item.qty;
    totalPrice += (item.price * item.qty);
    textSummary += `${item.name} (x${item.qty}) - PKR ${item.price * item.qty}\n`;
    
    cartHTML += `
      <div class="cart-item-row">
        <div class="cart-item-details">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-price">PKR ${item.price * item.qty}</span>
        </div>
        <div class="cart-item-qty-box">
          <button class="qty-btn" onclick="changeQty('${item.name}', -1)">-</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.name}', 1)">+</button>
        </div>
      </div>
    `;
  });
  
  container.innerHTML = cartHTML;
  totalAmountEl.textContent = `PKR ${totalPrice}`;
  countNav.textContent = totalItems;
  countBadge.textContent = totalItems;
  
  orderTextArea.value = textSummary + `\nGrand Total: PKR ${totalPrice}`;
}

function scrollToOrderForm() {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add some products first.");
    return;
  }
  toggleCart();
  closePanel();
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
}

function submitOrder() {
  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  
  if (cart.length === 0) {
    alert('Your cart is empty. Please add items before ordering.');
    return;
  }
  if (!name || !phone) {
    alert('Please fill in your name and phone number.');
    return;
  }
  
  document.getElementById('successMsg').style.display = 'block';
  const msg = document.getElementById('fmsg').value;
  const addr = document.getElementById('faddr').value;
  
  const text = `🛒 *New Order from Butt General Store* 🛒%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Address:* ${encodeURIComponent(addr || 'Not provided')}%0A%0A*Items Ordered:*%0A${encodeURIComponent(msg)}`;
  
  setTimeout(() => {
    window.open('https://wa.me/923177910863?text=' + text, '_blank');
  }, 800);
}