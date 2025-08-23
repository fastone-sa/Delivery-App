document.addEventListener('DOMContentLoaded', () => {
  // --- CONFIGURATION ---
  const Config = {
    // !!! SECURITY WARNING !!!
    // The admin phone number is hardcoded here in the frontend code.
    // This is highly insecure as it's publicly visible.
    // In a real-world application, authentication and authorization
    // MUST be handled by a secure backend server.
    ADMIN_PHONE: '00966555302417',
    DISHES: [
      { id: 'd1', name: 'كبسة دجاج', price: 35, description: 'أرز كبسة مع دجاج مشوي، بهارات سعودية أصيلة.' },
      { id: 'd2', name: 'مندي لحم', price: 50, description: 'لحم طازج مطبوخ على الفحم مع أرز مندي.' },
      { id: 'd3', name: 'مشاوي مشكلة', price: 60, description: 'تشكيلة مشاوي لذيذة مع صوص خاص.' }
    ]
  };

  // --- STATE MANAGEMENT ---
  const State = {
    currentUser: null,
    cart: [],
    orders: [],
    currentDish: null,

    // Initialize state by loading from API
    init() {
      const persistedState = API.loadState();
      this.currentUser = persistedState.currentUser;
      this.cart = persistedState.cart;
      this.orders = persistedState.orders;
    },

    // Setters that also save state
    setCurrentUser(user) {
      this.currentUser = user;
      API.saveState();
    },
    setCart(cart) {
      this.cart = cart;
      API.saveState();
    },
    setOrders(orders) {
      this.orders = orders;
      API.saveState();
    },
    setCurrentDish(dish) {
      this.currentDish = dish;
    },
    addToCart(dish) {
      this.cart.push(dish);
      API.saveState();
    },
    addOrder(order) {
      this.orders.push(order);
      API.saveState();
    },
    updateOrderStatus(orderId, status) {
        const order = this.orders.find(o => o.id === orderId);
        if (order) {
            order.status = status;
            API.saveState();
        }
    }
  };

  // --- API (LocalStorage Persistence) ---
  const API = {
    saveState() {
      const appState = {
        currentUser: State.currentUser,
        cart: State.cart,
        orders: State.orders
      };
      localStorage.setItem('deliveryAppState', JSON.stringify(appState));
    },
    loadState() {
      const savedState = localStorage.getItem('deliveryAppState');
      if (savedState) {
        const parsed = JSON.parse(savedState);
        // Provide fallbacks for robustness
        return {
          currentUser: parsed.currentUser || null,
          cart: parsed.cart || [],
          orders: parsed.orders || []
        };
      }
      return { currentUser: null, cart: [], orders: [] };
    }
  };

  // --- UI RENDERING & MANIPULATION ---
  const UI = {
    // DOM Element references
    elements: {
      loginScreen: document.getElementById('login-screen'),
      menuScreen: document.getElementById('menu-screen'),
      dishDetailScreen: document.getElementById('dish-detail-screen'),
      cartScreen: document.getElementById('cart-screen'),
      adminScreen: document.getElementById('admin-screen'),
      navMenuBtn: document.getElementById('nav-menu'),
      navCartBtn: document.getElementById('nav-cart'),
      navAdminBtn: document.getElementById('nav-admin'),
      navLogoutBtn: document.getElementById('nav-logout'),
      cartCountSpan: document.getElementById('cart-count'),
      dishNameEl: document.getElementById('dish-name'),
      dishDescEl: document.getElementById('dish-description'),
      dishPriceEl: document.getElementById('dish-price'),
      addToCartBtn: document.getElementById('add-to-cart-btn'),
      dishesListEl: document.getElementById('dishes-list'),
      cartItemsEl: document.getElementById('cart-items'),
      ordersListEl: document.getElementById('orders-list'),
      phoneInput: document.getElementById('phone-input'),
      notification: document.getElementById('notification'),
    },

    showScreen(screen) {
        [this.elements.loginScreen, this.elements.menuScreen, this.elements.dishDetailScreen, this.elements.cartScreen, this.elements.adminScreen].forEach(s => s.classList.add('hidden'));
        screen.classList.remove('hidden');
    },

    showNotification(msg) {
      this.elements.notification.textContent = msg;
      this.elements.notification.classList.add('show');
      setTimeout(() => this.elements.notification.classList.remove('show'), 3000);
    },

    updateNav() {
      this.elements.cartCountSpan.textContent = State.cart.length;
      const isAdmin = State.currentUser && State.currentUser.isAdmin;
      this.elements.navAdminBtn.style.display = isAdmin ? 'inline-block' : 'none';
    },

    renderDishes() {
      this.elements.dishesListEl.innerHTML = '';
      Config.DISHES.forEach(d => {
        const card = document.createElement('div');
        card.className = 'dish-card';
        card.innerHTML = `
          <div class="dish-title">${d.name}</div>
          <div class="dish-price">${d.price} ريال</div>
          <button data-dish-id="${d.id}">التفاصيل</button>
        `;
        this.elements.dishesListEl.appendChild(card);
      });
    },

    renderDishDetail(dish) {
        this.elements.dishNameEl.textContent = dish.name;
        this.elements.dishDescEl.textContent = dish.description;
        this.elements.dishPriceEl.textContent = `${dish.price} ريال`;
        this.showScreen(this.elements.dishDetailScreen);
    },

    renderCart() {
      this.elements.cartItemsEl.innerHTML = '';
      if (State.cart.length === 0) {
        this.elements.cartItemsEl.textContent = 'السلة فارغة';
        return;
      }
      State.cart.forEach(item => {
        const div = document.createElement('div');
        div.textContent = `${item.name} - ${item.price} ريال`;
        this.elements.cartItemsEl.appendChild(div);
      });
    },

    renderOrders() {
      this.elements.ordersListEl.innerHTML = '';
      if (State.orders.length === 0) {
        this.elements.ordersListEl.textContent = 'لا توجد طلبات حالياً.';
        return;
      }
      State.orders.forEach(order => {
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
        this.elements.ordersListEl.appendChild(div);
      });
    }
  };

  // --- APPLICATION LOGIC & EVENT HANDLING ---
  const App = {
    init() {
      State.init();
      this.bindEvents();

      if (State.currentUser) {
        UI.renderDishes();
        UI.showScreen(UI.elements.menuScreen);
      } else {
        UI.showScreen(UI.elements.loginScreen);
      }
      UI.updateNav();
    },

    bindEvents() {
      // Login
      document.getElementById('login-btn').addEventListener('click', this.handleLogin);

      // Navigation
      UI.elements.navMenuBtn.addEventListener('click', () => UI.showScreen(UI.elements.menuScreen));
      UI.elements.navCartBtn.addEventListener('click', this.handleShowCart);
      UI.elements.navAdminBtn.addEventListener('click', this.handleShowAdmin);
      UI.elements.navLogoutBtn.addEventListener('click', this.handleLogout);

      // Back buttons
      document.getElementById('back-to-menu').addEventListener('click', () => UI.showScreen(UI.elements.menuScreen));
      document.getElementById('back-to-menu-from-cart').addEventListener('click', () => UI.showScreen(UI.elements.menuScreen));
      document.getElementById('back-to-menu-from-admin').addEventListener('click', () => UI.showScreen(UI.elements.menuScreen));

      // Dish actions
      UI.elements.dishesListEl.addEventListener('click', this.handleViewDish);
      UI.elements.addToCartBtn.addEventListener('click', this.handleAddToCart);

      // Cart actions
      document.getElementById('checkout-btn').addEventListener('click', this.handleCheckout);

      // Admin actions
      UI.elements.ordersListEl.addEventListener('change', this.handleUpdateOrderStatus);
    },

    handleLogin() {
      const phone = UI.elements.phoneInput.value.trim();
      if (!phone.match(/^(\+9665|009665)\d{8}$/)) {
        alert('يرجى إدخال رقم هاتف سعودي صالح (مثال: +9665xxxxxxxx أو 009665xxxxxxxx)');
        return;
      }

      const user = {
        phone,
        isAdmin: phone === Config.ADMIN_PHONE
      };

      State.setCurrentUser(user);
      UI.renderDishes();
      UI.updateNav();
      UI.showScreen(UI.elements.menuScreen);
      UI.showNotification(`مرحباً ${phone}`);
      UI.elements.phoneInput.value = '';
    },

    handleLogout() {
      State.setCurrentUser(null);
      State.setCart([]);
      UI.updateNav();
      UI.showScreen(UI.elements.loginScreen);
    },

    handleViewDish(e) {
        if (e.target.tagName === 'BUTTON' && e.target.dataset.dishId) {
            const dish = Config.DISHES.find(d => d.id === e.target.dataset.dishId);
            if (dish) {
                State.setCurrentDish(dish);
                UI.renderDishDetail(dish);
            }
        }
    },

    handleAddToCart() {
        if (State.currentDish) {
            State.addToCart(State.currentDish);
            UI.updateNav();
            UI.showNotification('تمت إضافة الطبق إلى السلة');
            UI.showScreen(UI.elements.menuScreen);
        }
    },

    handleShowCart() {
        UI.renderCart();
        UI.showScreen(UI.elements.cartScreen);
    },

    handleCheckout() {
        if (State.cart.length === 0) {
            alert('السلة فارغة');
            return;
        }
        const newOrder = {
            id: 'ORD' + Date.now(),
            userPhone: State.currentUser.phone,
            items: [...State.cart],
            status: 'جديد'
        };
        State.addOrder(newOrder);
        State.setCart([]);
        UI.updateNav();
        UI.showNotification(`تم إنشاء الطلب (${newOrder.id}) بنجاح`);
        UI.showScreen(UI.elements.menuScreen);
    },

    handleShowAdmin() {
        UI.renderOrders();
        UI.showScreen(UI.elements.adminScreen);
    },

    handleUpdateOrderStatus(e) {
        if (e.target.tagName === 'SELECT' && e.target.dataset.orderId) {
            const orderId = e.target.dataset.orderId;
            const newStatus = e.target.value;
            State.updateOrderStatus(orderId, newStatus);
            UI.showNotification(`تم تحديث حالة الطلب (${orderId}) إلى "${newStatus}"`);
        }
    }
  };

  // --- App Initialization ---
  App.init();
});
