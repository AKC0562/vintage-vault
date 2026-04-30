import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/order-confirmed.css';

const OrderConfirmedPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showContent, setShowContent] = useState(false);

  // Get order details passed via navigation state
  const orderItems = location.state?.orderItems || [];
  const orderTotal = location.state?.orderTotal || 0;

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Redirect if user lands here directly without placing an order
  useEffect(() => {
    if (!location.state?.orderItems) {
      const redirectTimer = setTimeout(() => navigate('/'), 3000);
      return () => clearTimeout(redirectTimer);
    }
  }, [location.state, navigate]);

  return (
    <div className="order-confirmed-page">
      {/* Confetti particles */}
      <div className="confetti-container" aria-hidden="true">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              '--delay': `${Math.random() * 3}s`,
              '--x-end': `${(Math.random() - 0.5) * 400}px`,
              '--y-end': `${Math.random() * 600 + 200}px`,
              '--rotation': `${Math.random() * 720}deg`,
              '--color': ['#c8956e', '#b07d5b', '#d4a982', '#8b6f47', '#e6c9a8', '#6b5b4a'][
                Math.floor(Math.random() * 6)
              ],
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className={`confirmed-container ${showContent ? 'visible' : ''}`}>
        {/* Success checkmark animation */}
        <div className="success-icon-wrapper">
          <div className="success-ring" />
          <svg className="success-checkmark" viewBox="0 0 52 52" aria-label="Order confirmed checkmark">
            <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
            <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
          </svg>
        </div>

        <h1 className="confirmed-title">Order Confirmed!</h1>
        <p className="confirmed-subtitle">
          Thank you for shopping with <span className="brand-highlight">SM Couture</span>
        </p>
        <p className="confirmed-message">
          Your order has been placed successfully and will be processed shortly.
        </p>

        {/* Order items summary */}
        {orderItems.length > 0 && (
          <div className="confirmed-order-summary">
            <h3 className="summary-heading">Order Summary</h3>
            <div className="confirmed-items-list">
              {orderItems.map((item, index) => (
                <div
                  key={item.product?.id || index}
                  className="confirmed-item"
                  style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                >
                  <div className="confirmed-item-image">
                    {item.product?.image ? (
                      <img src={item.product.image} alt={item.product.name} />
                    ) : (
                      <div className="item-image-placeholder">
                        <span>📦</span>
                      </div>
                    )}
                  </div>
                  <div className="confirmed-item-details">
                    <p className="confirmed-item-name">{item.product?.name || 'Product'}</p>
                    <p className="confirmed-item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="confirmed-item-price">
                    ₹{(parseFloat(item.product?.price || 0) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="confirmed-total">
              <span>Total Paid</span>
              <span className="total-amount">₹{parseFloat(orderTotal).toFixed(2)}</span>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="confirmed-actions">
          <button
            className="view-orders-btn"
            onClick={() => navigate('/orders')}
            id="view-orders-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <path d="M9 14l2 2 4-4" />
            </svg>
            View My Orders
          </button>
          <button
            className="continue-shopping-btn"
            onClick={() => navigate('/products')}
            id="continue-shopping-btn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmedPage;
