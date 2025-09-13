document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const loginScreen = document.getElementById('login-screen');
  const menuScreen = document.getElementById('menu-screen');
  const dishDetailScreen = document.getElementById('dish-detail-screen');
  const cartScreen = document.getElementById('cart-screen');
  const adminScreen = document.getElementById('admin-screen');

  const navMenuBtn = document.getElementById('nav-menu');
  const navCartBtn = document.getElementById('nav-cart');
  const navAdminBtn = document.getElementById('nav-admin');
  const navLogoutBtn = document.getElementById('nav-logout');
  const cartCountSpan = document.getElementById('cart-count');

  const dishNameEl = document.getElementById('dish-name');
  const dishDescEl = document.getElementById('dish-description');
  const dishPriceEl = document.getElementById('dish-price');
  const addToCartBtn = document.getElementById('add-to-cart-btn');

  const dishesListEl = document.getElementById('dishes-list');
  const cartItemsEl = document.getElementById('cart-items');
  const ordersListEl = document.getElementById('orders-list');

  // --- App State ---
  const dishes = [
    { id: 'd1', name: 'كبسة دجاج', price: 35, description: 'أرز كبسة مع دجاج مشوي، بهارات سعودية أصيلة.' },
    { id: 'd2', name: 'مندي لحم', price: 50, description: 'لحم طازج مطبوخ على الفحم مع أرز مندي.' },
    { id: 'd3', name: 'مشاوي مشكلة', price: 60, description: 'تشكيلة مشاوي لذيذة مع صوص خاص.' }
  ];
  let orders = [];
  let currentUser = null;
  let cart = [];
  let currentDish = null;

  // --- State Persistence (localStorage) ---

  function saveState() {
    const appState = { currentUser, cart, orders };
    localStorage.setItem('deliveryAppState', JSON.stringify(appState));
  }

  function loadState() {
    const savedState = localStorage.getItem('deliveryAppState');
    if (savedState) {
      const appState = JSON.parse(savedState);
      // Fallback to empty arrays if data is missing/corrupt
      currentUser = appState.currentUser || null;
      cart = appState.cart || [];
      orders = appState.orders || [];
    }
  }

  // --- UI Functions ---

  function showNotification(msg) {
    const notif = document.getElementById('notification');
    notif.textContent = msg;
    notif.classList.add('show');
    setTimeout(() => notif.classList.remove('show'), 3000);
  }

  function showScreen(screen) {
    [loginScreen, menuScreen, dishDetailScreen, cartScreen, adminScreen].forEach(s => s.classList.add('hidden'));
    screen.classList.remove('hidden');
  }

  function updateNav() {
    // Make sure cart is an array before accessing length
    cart = cart || [];
    cartCountSpan.textContent = cart.length;
    if (currentUser && currentUser.isAdmin) {
      navAdminBtn.style.display = 'inline-block';
    } else {
      navAdminBtn.style.display = 'none';
    }
  }

  // --- Render Functions ---

  function renderDishes() {
    dishesListEl.innerHTML = '';
    dishes.forEach(d => {
      const card = document.createElement('div');
      card.className = 'dish-card';
      card.innerHTML = `
        <div class="dish-title">${d.name}</div>
        <div class="dish-price">${d.price} ريال</div>
        <button data-dish-id="${d.id}">التفاصيل</button>
      `;
      dishesListEl.appendChild(card);
    });
  }

  function renderCart() {
    cartItemsEl.innerHTML = '';
    if (cart.length === 0) {
      cartItemsEl.textContent = 'السلة فارغة';
      return;
    }
    cart.forEach((item) => {
      const div = document.createElement('div');
      div.textContent = `${item.name} - ${item.price} ريال`;
      cartItemsEl.appendChild(div);
    });
  }

  function renderOrders() {
    ordersListEl.innerHTML = '';
    if (orders.length === 0) {
      ordersListEl.textContent = 'لا توجد طلبات حالياً.';
      return;
    }
    orders.forEach(order => {
      const div = document.createElement('div');
      div.style.border = '1px solid #c62828';
      div.style.marginBottom = '0.8rem';
      div.style.padding = '0.8rem';
      div.style.backgroundColor = '#fff0f0';
      div.innerHTML = `
        <b>رقم الطلب:</b> ${order.id}<br/>
        <b>رقم العميل:</b> ${order.userPhone}<br/>
        <b>حالة الطلب:</b> <select data-order-id="${order.id}">
          <option value="جديد" ${order.status === 'جديد' ? 'selected' : ''}>جديد</option>
          <option value="قيد التحضير" ${order.status === 'قيد التحضير' ? 'selected' : ''}>قيد التحضير</option>
          <option value="تم التوصيل" ${order.status === 'تم التوصيل' ? 'selected' : ''}>تم التوصيل</option>
        </select><br/>
        <b>العناصر:</b> ${order.items.map(i => i.name).join(', ')}
      `;
      ordersListEl.appendChild(div);
    });
  }

  // --- Event Handlers ---

  function viewDish(id) {
    const dish = dishes.find(d => d.id === id);
    if (!dish) return;
    currentDish = dish;
    dishNameEl.textContent = dish.name;
    dishDescEl.textContent = dish.description;
    dishPriceEl.textContent = dish.price + ' ريال';
    showScreen(dishDetailScreen);
  }

  function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    order.status = newStatus;
    saveState(); // Save state after update
    showNotification(`تم تحديث حالة الطلب (${orderId}) إلى "${newStatus}"`);
  }

  // Event delegation for dynamically created buttons
  dishesListEl.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON' && e.target.dataset.dishId) {
      viewDish(e.target.dataset.dishId);
    }
  });

  ordersListEl.addEventListener('change', (e) => {
    if (e.target.tagName === 'SELECT' && e.target.dataset.orderId) {
      updateOrderStatus(e.target.dataset.orderId, e.target.value);
    }
  });


  addToCartBtn.addEventListener('click', () => {
    if (!currentDish) return;
    cart.push(currentDish);
    saveState(); // Save state
    updateNav();
    showNotification('تمت إضافة الطبق إلى السلة');
    showScreen(menuScreen);
  });

  document.getElementById('login-btn').addEventListener('click', () => {
    const phoneInput = document.getElementById('phone-input');
    const phone = phoneInput.value.trim();
    if (!phone.match(/^(\+9665|009665)\d{8}$/)) {
      alert('يرجى إدخال رقم هاتف سعودي صالح (مثال: +9665xxxxxxxx أو 009665xxxxxxxx)');
      return;
    }
    // !!! تحذير أمني !!!
    // التحقق من صلاحيات المشرف يتم هنا في كود الواجهة الأمامية.
    // هذا الإجراء غير آمن لأن رقم هاتف المشرف يكون مكشوفًا للعامة.
    // في تطبيق حقيقي، يجب أن تتم عملية التحقق من الصلاحيات عبر خادم خلفي (backend)
    // لحماية البيانات والمنطق الحساس.
    currentUser = {
      phone,
      isAdmin: phone === '00966555302417' // هذا السطر غير آمن في تطبيق منشور
    };
    saveState(); // Save state
    renderDishes();
    updateNav();
    showScreen(menuScreen);
    showNotification(`مرحباً ${phone}`);
    phoneInput.value = ''; // Clear input after login
  });

  navLogoutBtn.addEventListener('click', () => {
    currentUser = null;
    cart = [];
    saveState(); // Save state
    updateNav(); // Update nav to show 0 items
    showScreen(loginScreen);
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
      alert('السلة فارغة');
      return;
    }
    const orderId = 'ORD' + Date.now();
    const newOrder = {
      id: orderId,
      userPhone: currentUser.phone,
      items: [...cart],
      status: 'جديد'
    };
    orders.push(newOrder);
    cart = [];
    saveState(); // Save state
    updateNav();
    showNotification(`تم إنشاء الطلب (${orderId}) بنجاح`);
    showScreen(menuScreen);
  });

  // Navigation buttons
  navMenuBtn.addEventListener('click', () => showScreen(menuScreen));
  navCartBtn.addEventListener('click', () => {
    renderCart();
    showScreen(cartScreen);
  });
  navAdminBtn.addEventListener('click', () => {
    renderOrders();
    showScreen(adminScreen);
  });
  document.getElementById('back-to-menu').addEventListener('click', () => showScreen(menuScreen));
  document.getElementById('back-to-menu-from-cart').addEventListener('click', () => showScreen(menuScreen));
  document.getElementById('back-to-menu-from-admin').addEventListener('click', () => showScreen(menuScreen));


  // --- App Initialization ---
  function init() {
    loadState();
    if (currentUser) {
      renderDishes();
      showScreen(menuScreen);
    } else {
      showScreen(loginScreen);
    }
    updateNav();
  }

  // Start the app
  init();
});
