import api from './api';

// Authentication APIs
export const authAPI = {
  login: (username, password) =>
    api.post('/token/', { username, password }),

  register: (userData) =>
    api.post('/users/register/', userData),

  getProfile: () =>
    api.get('/users/profile/'),

  updateProfile: (userData) =>
    api.put('/users/update_profile/', userData),
};

// Products APIs
export const productsAPI = {
  getProducts: (params = {}) =>
    api.get('/products/', { params }),

  getProductDetail: (id) =>
    api.get(`/products/${id}/`),

  getCategories: () =>
    api.get('/categories/'),

  addReview: (productId, reviewData) =>
    api.post(`/products/${productId}/add_review/`, reviewData),

  getWishlist: () =>
    api.get('/products/wishlist/'),

  toggleWishlist: (productId) =>
    api.post(`/products/${productId}/toggle_wishlist/`),
};

// Cart APIs
export const cartAPI = {
  getCart: () =>
    api.get('/cart/'),

  addToCart: (productId, quantity = 1) =>
    api.post('/cart/add/', { product_id: productId, quantity }),

  updateCartItem: (productId, quantity) =>
    api.put('/cart/update/', { product_id: productId, quantity }),

  removeFromCart: (productId) =>
    api.delete('/cart/remove/', { data: { product_id: productId } }),

  clearCart: () =>
    api.delete('/cart/clear/'),
};

// Orders APIs
export const ordersAPI = {
  createOrder: (orderData) =>
    api.post('/orders/create_order/', orderData),

  getOrders: () =>
    api.get('/orders/orders_list/'),

  getOrderDetail: (id) =>
    api.get(`/orders/${id}/order_detail/`),

  cancelOrder: (id) =>
    api.post(`/orders/${id}/cancel_order/`),

  updateOrderStatus: (id, status) =>
    api.post(`/orders/${id}/update_status/`, { status }),
};

// Payments APIs
export const paymentsAPI = {
  createPayment: (orderId) =>
    api.post('/payments/create/', { order_id: orderId }),

  verifyPayment: (paymentData) =>
    api.post('/payments/verify/', paymentData),

  refund: (orderId) =>
    api.post('/payments/refund/', { order_id: orderId }),
};
