import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus, FiLock } from 'react-icons/fi';
import { useCartStore } from '../store/useStore';
import toast from 'react-hot-toast';

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, loading, fetchCart, updateCartItem, removeFromCart } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity <= 0) {
      await removeFromCart(productId);
    } else {
      await updateCartItem(productId, newQuantity);
    }
  };

  const handleRemove = async (productId) => {
    await removeFromCart(productId);
    toast.success('Piece removed from bag');
  };

  const handleCheckout = () => {
    if (cart?.items?.length > 0) {
      navigate('/checkout');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-vintage-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vintage-900"></div>
      </div>
    );
  }

  const items = cart?.items || [];
  const isEmpty = items.length === 0;
  
  // Calculate pricing based on what the API returns, providing fallbacks
  const subtotal = cart?.total || items.reduce((sum, item) => sum + (item.product.discounted_price || item.product.price) * item.quantity, 0);
  const totalMRP = items.reduce((sum, item) => sum + (item.product.price) * item.quantity, 0);
  const discountAmount = totalMRP - subtotal;

  return (
    <div className="bg-vintage-50 min-h-screen py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
        
        {/* Cart Items List */}
        <div className="flex-1">
          <div className="flex justify-between items-center border-b border-vintage-200 pb-4 mb-6">
             <h1 className="text-2xl font-serif font-bold text-vintage-900">My Bag</h1>
             <span className="font-sans text-vintage-600 font-bold">{items.length} items</span>
          </div>

          {isEmpty ? (
            <div className="bg-white p-16 text-center border border-vintage-200 shadow-sm mt-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-vintage-100 rounded-full flex items-center justify-center">
                <FiLock className="w-10 h-10 text-vintage-300" />
              </div>
              <h2 className="text-xl font-serif text-vintage-900 mb-2">Your Bag is Empty</h2>
              <p className="text-vintage-500 text-sm mb-8">Add something timeless to your collection.</p>
              <Link to="/products" className="inline-block border text-sm uppercase tracking-widest border-vintage-800 text-vintage-800 px-8 py-3 hover:bg-vintage-800 hover:text-white transition-colors">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4 shadow-sm border border-vintage-200 bg-white p-4">
              {items.map((item) => {
                const p = item.product;
                const price = p.discounted_price || p.price;
                
                return (
                  <div key={p.id} className="flex gap-4 p-4 border border-vintage-100 relative group">
                    <button 
                      onClick={() => handleRemove(p.id)}
                      className="absolute top-4 right-4 text-vintage-400 hover:text-rose-600 transition-colors"
                      title="Remove from Bag"
                    >
                      <FiTrash2 className="w-5 h-5" />
                    </button>

                    <Link to={`/product/${p.id}`} className="w-24 h-32 shrink-0 bg-vintage-50 border border-vintage-200 overflow-hidden">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </Link>

                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <Link to={`/product/${p.id}`}>
                          <h3 className="font-serif font-bold text-base text-vintage-900 leading-tight mb-1">{p.brand || "Heritage Global"}</h3>
                          <p className="font-sans text-sm text-vintage-600 truncate max-w-[200px] mb-2">{p.name}</p>
                        </Link>
                        
                        <div className="flex flex-wrap items-baseline gap-2 mb-3">
                           <span className="font-bold text-vintage-900">${price.toFixed(2)}</span>
                           {p.discount_percentage > 0 && (
                             <>
                               <span className="text-xs text-vintage-400 line-through">${p.price.toFixed(2)}</span>
                               <span className="text-xs font-bold text-rose-600">{p.discount_percentage}% OFF</span>
                             </>
                           )}
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="flex items-center border border-vintage-300">
                          <button 
                            onClick={() => handleQuantityChange(p.id, item.quantity - 1)}
                            className="px-3 py-1 text-vintage-600 hover:bg-vintage-100 transition-colors"
                          >
                            <FiMinus className="w-3 h-3" />
                          </button>
                          <span className="px-3 py-1 font-bold text-sm text-vintage-900 min-w-[2.5rem] text-center border-l border-r border-vintage-300 bg-vintage-50">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => handleQuantityChange(p.id, item.quantity + 1)}
                            className="px-3 py-1 text-vintage-600 hover:bg-vintage-100 transition-colors"
                          >
                            <FiPlus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        {!isEmpty && (
          <div className="w-full md:w-80 shrink-0">
            <div className="bg-white border border-vintage-200 p-6 shadow-sm sticky top-24">
              <h2 className="text-sm font-bold uppercase tracking-widest text-vintage-900 border-b border-vintage-200 pb-4 mb-4">Price Details ({items.length} items)</h2>
              
              <div className="space-y-3 mb-6 text-sm font-sans text-vintage-700">
                <div className="flex justify-between">
                  <span>Total MRP</span>
                  <span>${totalMRP.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-rose-600">
                    <span>Discount on MRP</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="text-green-700 text-xs font-bold uppercase tracking-widest">Free</span>
                </div>
              </div>

              <div className="border-t border-vintage-200 pt-4 mb-6">
                <div className="flex justify-between items-center text-lg font-bold font-sans text-vintage-900">
                  <span>Total Amount</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-rose-700 text-white py-4 font-bold uppercase tracking-widest text-sm hover:bg-rose-800 transition-colors shadow-md"
              >
                Place Order
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CartPage;
