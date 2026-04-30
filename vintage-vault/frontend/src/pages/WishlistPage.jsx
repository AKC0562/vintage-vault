import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import { useWishlistStore, useCartStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

const WishlistPage = () => {
  const { wishlist, loading, fetchWishlist, toggleWishlist } = useWishlistStore();
  const { addToCart } = useCartStore();

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const handleAddToCart = async (product) => {
    const success = await addToCart(product, 1);
    if (success) {
      toast.success('Added to bag!');
    }
  };

  const handleToggleWishlist = async (product) => {
    await toggleWishlist(product);
    toast.success('Removed from wishlist');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-vintage-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vintage-900"></div>
      </div>
    );
  }

  return (
    <div className="bg-vintage-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-end border-b border-vintage-200 pb-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-vintage-900 flex items-center gap-3">
            <FiHeart className="text-rose-700" /> My Wishlist
          </h1>
          <span className="font-sans text-vintage-600 font-bold text-sm md:text-base">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white p-16 text-center border border-vintage-200 shadow-sm mt-8 max-w-2xl mx-auto">
            <div className="w-24 h-24 mx-auto mb-6 bg-vintage-100 rounded-full flex items-center justify-center">
              <FiHeart className="w-10 h-10 text-vintage-300" />
            </div>
            <h2 className="text-xl font-serif text-vintage-900 mb-2">Your Wishlist is Empty</h2>
            <p className="text-vintage-500 text-sm mb-8">Save your favorite vintage pieces here and review them anytime.</p>
            <Link to="/products" className="inline-block border text-sm uppercase tracking-widest border-vintage-800 text-vintage-800 px-8 py-3 hover:bg-vintage-800 hover:text-white transition-colors">
              Discover Fashion
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {wishlist.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                isInWishlist={true}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default WishlistPage;
