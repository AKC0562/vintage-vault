import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore, useProductStore, useWishlistStore, useCartStore } from './store/useStore';

// Components
import Navbar from './components/Navbar';
import ToastProvider from './components/ToastProvider';

// Pages
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './pages/OrdersPage';
import OrderConfirmedPage from './pages/OrderConfirmedPage';

import './App.css';

// Protected Route Component
const ProtectedRoute = ({ isAuthenticated, children }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const { isAuthenticated, getProfile } = useAuthStore();
  const { fetchProducts, fetchCategories } = useProductStore();
  const { fetchWishlist } = useWishlistStore();
  const { fetchCart } = useCartStore();

  useEffect(() => {
    // Initialize products and categories
    fetchProducts();
    fetchCategories();
    
    // Initialize local storage states
    fetchCart();
    fetchWishlist();

    // If authenticated, fetch user profile
    if (isAuthenticated) {
      getProfile();
    }
  }, [isAuthenticated]);

  return (
    <Router>
      <ToastProvider />
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />

            {/* Protected Routes */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <CartPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <CheckoutPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <OrdersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/order-confirmed"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <OrderConfirmedPage />
                </ProtectedRoute>
              }
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
