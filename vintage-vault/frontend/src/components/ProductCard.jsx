import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';

const ProductCard = ({ product, onAddToCart, onToggleWishlist, isInWishlist }) => {
  const discountedPrice = product?.discounted_price || product?.price || 0;
  
  return (
    <div className="group relative bg-white border border-vintage-100 hover:shadow-xl transition-all duration-300 ease-in-out cursor-pointer hover:-translate-y-1 overflow-hidden" 
         style={{ borderRadius: '4px' }}>
      
      {/* Image Section */}
      <Link to={`/product/${product?.id}`} className="block relative aspect-[3/4] overflow-hidden bg-vintage-50">
        <img
          src={product?.image || '/placeholder.png'}
          alt={product?.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
           {product?.discount_percentage > 0 && (
             <div className="bg-red-800 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-sm">
               {product.discount_percentage}% OFF
             </div>
           )}
           <div className="bg-vintage-900/80 backdrop-blur-sm text-vintage-50 text-[10px] font-medium px-2 py-1 uppercase tracking-wider shadow-sm flex items-center">
             Vintage Collection
           </div>
        </div>

        {/* Rating overlay on bottom-left image */}
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-sm flex items-center gap-1 shadow-sm text-xs font-semibold text-vintage-900">
           <span>{product?.rating?.toFixed(1) || "4.5"}</span>
           <AiFillStar className="text-vintage-600" />
           <span className="text-vintage-500 border-l border-vintage-300 pl-1 ml-1 font-medium">{product?.rating_count || 0}</span>
        </div>
      </Link>

      {/* Info Section */}
      <div className="p-4 bg-white">
        <Link to={`/product/${product?.id}`} className="block">
          <p className="font-serif font-bold text-vintage-900 text-base truncate mb-1">
            {product?.brand || "Heritage Global"}
          </p>
          <h3 className="font-sans text-vintage-600 text-sm font-normal truncate mb-2">
            {product?.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-2 mb-3">
          <span className="font-sans font-bold text-vintage-900">
            ${discountedPrice.toFixed(2)}
          </span>
          {product?.discount_percentage > 0 && (
            <span className="font-sans text-xs text-vintage-400 line-through">
              ${product?.price?.toFixed(2)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddToCart(product); }}
            className="flex-1 flex items-center justify-center gap-2 bg-white border border-vintage-300 text-vintage-800 py-2 text-sm font-semibold uppercase tracking-wide hover:bg-vintage-900 hover:text-white hover:border-vintage-900 transition-colors duration-200"
          >
            <FiShoppingCart className="w-4 h-4" /> Add
          </button>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleWishlist(product); }}
            className={`flex items-center justify-center p-2 border transition-colors duration-200 ${
              isInWishlist 
              ? 'bg-rose-50 border-rose-200 text-rose-600' 
              : 'bg-white border-vintage-300 text-vintage-400 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50'
            }`}
          >
            <FiHeart className="w-5 h-5" style={{ fill: isInWishlist ? 'currentColor' : 'none' }} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
