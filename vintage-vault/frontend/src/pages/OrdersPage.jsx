import React, { useEffect, useState } from 'react';
import { ordersAPI } from '../services/apiService';
import '../styles/orders.css';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-page">
      <div className="orders-container">
        <h1>My Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <p>You haven't placed any orders yet</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <h3>Order #{order.order_number}</h3>
                  <span className={`status ${order.status}`}>{order.status}</span>
                </div>

                <div className="order-details">
                  <div className="detail-row">
                    <span>Date:</span>
                    <span>{new Date(order.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-row">
                    <span>Total:</span>
                    <span>₹{parseFloat(order.total_amount).toFixed(2)}</span>
                  </div>
                  <div className="detail-row">
                    <span>Payment:</span>
                    <span className={`payment-${order.payment_status}`}>
                      {order.payment_status}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span>Items:</span>
                    <span>{order.total_items}</span>
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map((item) => (
                    <div key={item.id} className="order-item">
                      <span>{item.product_name}</span>
                      <span>x{item.quantity}</span>
                      <span>₹{parseFloat(item.total_price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage;
