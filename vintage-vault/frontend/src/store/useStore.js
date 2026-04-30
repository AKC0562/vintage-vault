import { create } from 'zustand';
import { authAPI, cartAPI, productsAPI } from '../services/apiService';

// Auth Store
export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: !!localStorage.getItem('access_token'),
  loading: false,
  error: null,

  login: async (username, password) => {
    set({ loading: true, error: null });
    try {
      const response = await authAPI.login(username, password);
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
      const profileResponse = await authAPI.getProfile();
      set({ user: profileResponse.data, isAuthenticated: true, loading: false });
      return true;
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Login failed',
        loading: false,
      });
      return false;
    }
  },

  register: async (userData) => {
    set({ loading: true, error: null });
    try {
      await authAPI.register(userData);
      const loginSuccess = await get().login(userData.username, userData.password);
      set({ loading: false });
      return loginSuccess;
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Registration failed',
        loading: false,
      });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    set({ user: null, isAuthenticated: false });
  },

  getProfile: async () => {
    try {
      const response = await authAPI.getProfile();
      set({ user: response.data });
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    }
  },

  updateProfile: async (userData) => {
    try {
      const response = await authAPI.updateProfile(userData);
      set({ user: response.data.user });
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Update failed' });
      return false;
    }
  },
}));

// Cart Store
export const useCartStore = create((set, get) => ({
  cart: { items: [], total: 0 },
  loading: false,
  error: null,

  fetchCart: async () => {
    set({ loading: true });
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        set({ cart: JSON.parse(storedCart), loading: false });
      } else {
        set({ cart: { items: [], total: 0 }, loading: false });
      }
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  addToCart: async (product, quantity = 1) => {
    if (!product || !product.id) return false;
    // Allow treating productId as full product object string or product object
    // Wait, the existing code calls `addToCart(productId)`. We need to handle `addToCart(productObj)` if we change the args.
    // If it's a primitive ID, we can't find it in our RapidAPI without another fetch.
    // So the product component MUST pass the full product object.
    const currentCart = get().cart;
    const existingItemIndex = currentCart.items.findIndex(item => item.product.id === product.id);
    let newItems = [...currentCart.items];

    if (existingItemIndex > -1) {
      newItems[existingItemIndex].quantity += quantity;
    } else {
      newItems.push({ product, quantity });
    }

    const total = newItems.reduce((acc, item) => acc + (parseFloat(item.product.price) * item.quantity), 0);
    const newCart = { items: newItems, total };

    localStorage.setItem('cart', JSON.stringify(newCart));
    set({ cart: newCart });
    return true;
  },

  updateCartItem: async (productId, quantity) => {
    const currentCart = get().cart;
    let newItems = [...currentCart.items];

    if (quantity <= 0) {
      newItems = newItems.filter(item => item.product.id !== productId);
    } else {
      const itemIndex = newItems.findIndex(item => item.product.id === productId);
      if (itemIndex > -1) {
        newItems[itemIndex].quantity = quantity;
      }
    }

    const total = newItems.reduce((acc, item) => acc + (parseFloat(item.product.price) * item.quantity), 0);
    const newCart = { items: newItems, total };

    localStorage.setItem('cart', JSON.stringify(newCart));
    set({ cart: newCart });
    return true;
  },

  removeFromCart: async (productId) => {
    const currentCart = get().cart;
    const newItems = currentCart.items.filter(item => item.product.id !== productId);
    const total = newItems.reduce((acc, item) => acc + (parseFloat(item.product.price) * item.quantity), 0);
    const newCart = { items: newItems, total };

    localStorage.setItem('cart', JSON.stringify(newCart));
    set({ cart: newCart });
    return true;
  },

  clearCart: async () => {
    const newCart = { items: [], total: 0 };
    localStorage.setItem('cart', JSON.stringify(newCart));
    set({ cart: newCart });
    return true;
  },
}));

// Products Store
export const useProductStore = create((set) => ({
  products: [],
  categories: [],
  loading: false,
  error: null,

  fetchProducts: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      const response = await productsAPI.getProducts(params);
      set({ products: response.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const response = await productsAPI.getCategories();
      set({ categories: response.data });
    } catch (error) {
      set({ error: error.message });
    }
  },
}));

// Wishlist Store
export const useWishlistStore = create((set, get) => ({
  wishlist: [],
  loading: false,
  error: null,

  fetchWishlist: async () => {
    set({ loading: true });
    try {
      const storedWishlist = localStorage.getItem('wishlist');
      if (storedWishlist) {
        set({ wishlist: JSON.parse(storedWishlist), loading: false });
      } else {
        set({ wishlist: [], loading: false });
      }
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  toggleWishlist: async (product) => {
    try {
      if (!product || !product.id) {
        // Fallback for cases where only ID is passed (e.g. from places we haven't updated yet)
        if (typeof product === 'number' || typeof product === 'string') {
          const currentWishlist = get().wishlist;
          const newWishlist = currentWishlist.filter(p => p.id !== product);
          localStorage.setItem('wishlist', JSON.stringify(newWishlist));
          set({ wishlist: newWishlist });
          return false; // Removed
        }
        return false;
      }
      
      const currentWishlist = get().wishlist;
      const exists = currentWishlist.some(p => p.id === product.id);
      
      let newWishlist;
      if (exists) {
        newWishlist = currentWishlist.filter(p => p.id !== product.id);
      } else {
        newWishlist = [...currentWishlist, product];
      }
      
      localStorage.setItem('wishlist', JSON.stringify(newWishlist));
      set({ wishlist: newWishlist });
      
      return !exists;
    } catch (error) {
      set({ error: error.message });
      return false;
    }
  },
}));
