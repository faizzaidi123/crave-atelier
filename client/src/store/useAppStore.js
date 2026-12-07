import { create } from 'zustand';
import axios from 'axios';
import { fallbackCategories, savedLocationsList } from '../data/fallbackData';

const api = axios.create({
  baseURL: '/api',
  timeout: 8000,
});

const getInitialTheme = () => {
  const saved = localStorage.getItem('crave_theme');
  return saved || 'dark';
};

export const useAppStore = create((set, get) => ({
  // Theme: 'dark' | 'light' | 'system'
  theme: getInitialTheme(),
  setTheme: (mode) => {
    localStorage.setItem('crave_theme', mode);
    const root = document.documentElement;
    if (mode === 'dark' || (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    set({ theme: mode });
  },

  // User & Auth
  user: JSON.parse(localStorage.getItem('crave_user') || 'null') || {
    _id: 'user_demo',
    name: 'Aarav Singhania',
    email: 'aarav@craveatelier.com',
    phone: '+91 98101 77290',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=85',
    role: 'user',
    foodCoins: 1480,
    loyaltyTier: 'Gold',
  },
  token: localStorage.getItem('crave_token') || 'demo_jwt_token_atelier',
  isAuthenticated: true,

  login: async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data.success) {
        localStorage.setItem('crave_user', JSON.stringify(data.user));
        localStorage.setItem('crave_token', data.token);
        set({ user: data.user, token: data.token, isAuthenticated: true, isAuthModalOpen: false });
        get().addToast(`Welcome back, ${data.user.name}!`, 'success');
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid credentials. Try aarav@craveatelier.com / password123';
      get().addToast(msg, 'error');
      return { success: false, message: msg };
    }
  },

  register: async (payload) => {
    try {
      const { data } = await api.post('/auth/register', payload);
      if (data.success) {
        localStorage.setItem('crave_user', JSON.stringify(data.user));
        localStorage.setItem('crave_token', data.token);
        set({ user: data.user, token: data.token, isAuthenticated: true, isAuthModalOpen: false });
        get().addToast(`Welcome to Crave Atelier! +500 FoodCoins gifted.`, 'success');
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      get().addToast(msg, 'error');
      return { success: false, message: msg };
    }
  },

  logout: () => {
    localStorage.removeItem('crave_user');
    localStorage.removeItem('crave_token');
    set({ user: null, token: null, isAuthenticated: false });
    get().addToast('Signed out of your Atelier account.', 'info');
  },

  // Catalog Data
  categories: fallbackCategories,
  foods: [],
  restaurants: [],
  coupons: [],
  reviews: [],
  orders: [],
  isLoadingCatalog: true,
  activeCategory: 'All',
  setActiveCategory: (cat) => set({ activeCategory: cat }),

  fetchInitialData: async () => {
    set({ isLoadingCatalog: true });
    try {
      const [catRes, foodRes, restRes, coupRes, revRes, ordRes] = await Promise.all([
        api.get('/categories'),
        api.get('/foods'),
        api.get('/restaurants'),
        api.get('/coupons'),
        api.get('/reviews'),
        api.get('/orders'),
      ]);
      set({
        categories: catRes.data.categories || fallbackCategories,
        foods: foodRes.data.foods || [],
        restaurants: restRes.data.restaurants || [],
        coupons: coupRes.data.coupons || [],
        reviews: revRes.data.reviews || [],
        orders: ordRes.data.orders || [],
        isLoadingCatalog: false,
      });
    } catch (err) {
      set({ isLoadingCatalog: false });
    }
  },

  // Location System
  locations: savedLocationsList,
  currentLocation: savedLocationsList[0],
  isLocationModalOpen: false,
  setLocationModalOpen: (open) => set({ isLocationModalOpen: open }),
  selectLocation: (loc) => {
    set({ currentLocation: loc, isLocationModalOpen: false });
    get().addToast(`Delivering to ${loc.label} (${loc.eta})`, 'success');
  },

  // Modals & Drawers
  isSearchModalOpen: false,
  setSearchModalOpen: (open) => set({ isSearchModalOpen: open }),
  isCartOpen: false,
  setCartOpen: (open) => set({ isCartOpen: open }),
  isAuthModalOpen: false,
  setAuthModalOpen: (open) => set({ isAuthModalOpen: open }),
  selectedFoodModal: null,
  setSelectedFoodModal: (food) => set({ selectedFoodModal: food }),
  selectedRestaurantModal: null,
  setSelectedRestaurantModal: (rest) => set({ selectedRestaurantModal: rest }),

  // Favorites
  favoriteFoods: JSON.parse(localStorage.getItem('crave_fav_foods') || '["food_1","food_2","food_3","food_6"]'),
  favoriteRestaurants: JSON.parse(localStorage.getItem('crave_fav_rests') || '["rest_1","rest_2","rest_3"]'),

  toggleFavoriteFood: (foodId, foodName = 'Dish') => {
    const current = get().favoriteFoods;
    const exists = current.includes(foodId);
    const updated = exists ? current.filter((id) => id !== foodId) : [...current, foodId];
    localStorage.setItem('crave_fav_foods', JSON.stringify(updated));
    set({ favoriteFoods: updated });
    get().addToast(exists ? `Removed ${foodName} from Favorites` : `Saved ${foodName} to Favorites ♥`, 'info');
  },

  toggleFavoriteRestaurant: (restId, restName = 'Kitchen') => {
    const current = get().favoriteRestaurants;
    const exists = current.includes(restId);
    const updated = exists ? current.filter((id) => id !== restId) : [...current, restId];
    localStorage.setItem('crave_fav_rests', JSON.stringify(updated));
    set({ favoriteRestaurants: updated });
    get().addToast(exists ? `Removed ${restName} from Favorites` : `Saved ${restName} to Favorites ♥`, 'info');
  },

  // Cart System with Pre-populated Gourmet Items for Instant Interactive Testing
  cart: JSON.parse(
    localStorage.getItem('crave_cart') ||
      JSON.stringify([
        {
          cartItemId: 'food_1_Regular_default',
          foodId: 'food_1',
          name: 'Black Truffle Wagyu Brioche Burger',
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85',
          price: 549,
          quantity: 1,
          size: 'Regular (Single Smash)',
          addons: [{ name: 'Extra Black Truffle Aioli', price: 89 }],
          restaurantName: 'Kuro Wagyu & Craft',
          isVeg: false,
        },
      ])
  ),
  appliedCoupon: {
    code: 'WELCOME50',
    discountAmount: 120,
    title: '50% OFF Your First Atelier Feast',
  },

  addToCart: (food, quantity = 1, size = 'Regular', addons = []) => {
    const addonTotal = addons.reduce((s, a) => s + Number(a.price || 0), 0);
    const sizeObj = (food.sizes || []).find((s) => s.name === size);
    const sizeDelta = sizeObj ? Number(sizeObj.priceDelta || 0) : 0;
    const unitPrice = Number(food.price) + sizeDelta + addonTotal;
    const cartItemId = `${food._id}_${size}_${addons.map((a) => a.name).join('-')}`;

    const existingCart = [...get().cart];
    const idx = existingCart.findIndex((item) => item.cartItemId === cartItemId);

    if (idx > -1) {
      existingCart[idx].quantity += quantity;
    } else {
      existingCart.push({
        cartItemId,
        foodId: food._id,
        name: food.name,
        image: food.image,
        price: unitPrice,
        quantity,
        size,
        addons,
        restaurantName: food.restaurantName,
        isVeg: food.isVeg,
      });
    }

    localStorage.setItem('crave_cart', JSON.stringify(existingCart));
    set({ cart: existingCart, selectedFoodModal: null });
    get().addToast(`Added ${food.name} to your Atelier bag`, 'success');
  },

  updateCartQuantity: (cartItemId, delta) => {
    let existingCart = [...get().cart];
    const idx = existingCart.findIndex((i) => i.cartItemId === cartItemId);
    if (idx === -1) return;

    const newQty = existingCart[idx].quantity + delta;
    if (newQty <= 0) {
      existingCart = existingCart.filter((i) => i.cartItemId !== cartItemId);
    } else {
      existingCart[idx].quantity = newQty;
    }
    localStorage.setItem('crave_cart', JSON.stringify(existingCart));
    set({ cart: existingCart });
  },

  removeFromCart: (cartItemId) => {
    const updated = get().cart.filter((i) => i.cartItemId !== cartItemId);
    localStorage.setItem('crave_cart', JSON.stringify(updated));
    set({ cart: updated });
    get().addToast('Item removed from cart', 'info');
  },

  clearCart: () => {
    localStorage.setItem('crave_cart', JSON.stringify([]));
    set({ cart: [], appliedCoupon: null });
  },

  applyCouponCode: async (code) => {
    const subtotal = get().cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    try {
      const { data } = await api.post('/coupons/validate', { code, subtotal });
      if (data.success) {
        set({
          appliedCoupon: {
            code: data.coupon.code,
            discountAmount: data.discountAmount,
            title: data.coupon.title,
          },
        });
        get().addToast(data.message, 'success');
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid coupon code';
      get().addToast(msg, 'error');
      return { success: false, message: msg };
    }
  },

  removeCoupon: () => {
    set({ appliedCoupon: null });
    get().addToast('Promo code removed', 'info');
  },

  // Toast Notifications
  toasts: [],
  addToast: (message, type = 'success') => {
    const id = Date.now() + Math.random();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 3600);
  },
}));
