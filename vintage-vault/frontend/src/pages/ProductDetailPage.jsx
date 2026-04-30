import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiChevronRight } from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';
import { productsAPI } from '../services/apiService';
import { useCartStore, useWishlistStore } from '../store/useStore';
import toast from 'react-hot-toast';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const { addToCart } = useCartStore();
  const { wishlist, toggleWishlist } = useWishlistStore();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getProductDetail(id);
      setProduct(response.data);
    } catch (error) {
      toast.error('Failed to load product');
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!selectedSize) {
       toast.error("Please select a size first");
       return;
    }
    const success = await addToCart(product, 1);
    if (success) {
      toast.success('Added to bag!');
    }
  };

  const handleToggleWishlist = async () => {
    await toggleWishlist(product);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-vintage-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-vintage-900"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-vintage-50 flex flex-col justify-center items-center">
        <h2 className="text-2xl font-serif text-vintage-900 mb-4">Product Not Found</h2>
        <Link to="/products" className="text-vintage-600 underline">Return to Shop</Link>
      </div>
    );
  }

  const discountedPrice = product?.discounted_price || product?.price || 0;
  const isInWishlist = wishlist.some((p) => p.id === product?.id);

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="border-b border-vintage-100 bg-vintage-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex text-xs font-sans text-vintage-500 uppercase tracking-wider">
          <Link to="/" className="hover:text-vintage-900 transition-colors">Home</Link>
          <FiChevronRight className="mx-2" />
          <Link to="/products" className="hover:text-vintage-900 transition-colors">Global Collections</Link>
          <FiChevronRight className="mx-2" />
          <span className="text-vintage-900 font-bold truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16">
          
          {/* Image Gallery */}
          <div className="w-full md:w-1/2 lg:w-3/5 shrink-0 flex gap-4">
             {/* Thumbnails (desktop only, simplified for now) */}
             <div className="hidden lg:flex flex-col gap-4 w-20 shrink-0">
                <div className="aspect-[3/4] bg-vintage-50 border border-vintage-800 p-1 cursor-pointer">
                  <img src={product.image} alt="thumb" className="w-full h-full object-cover" />
                </div>
                {/* Additional thumbnails could go here */}
             </div>
             
             {/* Main Image */}
             <div className="w-full relative aspect-[3/4] sm:aspect-[4/5] bg-vintage-50 group overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover cursor-zoom-in" 
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 font-bold text-xs uppercase tracking-widest text-vintage-900 border border-vintage-200">
                  Vintage Original
                </div>
             </div>
          </div>

          {/* Product Details right side */}
          <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col pt-2">
             <h1 className="text-2xl font-serif text-vintage-900 font-bold mb-1">{product.brand || "Heritage Global"}</h1>
             <h2 className="text-lg font-sans text-vintage-500 mb-4">{product.name}</h2>
             
             <div className="flex items-center gap-4 mb-6 border-b border-vintage-100 pb-6">
                <div className="flex items-center gap-1 border border-vintage-200 px-2 py-1 rounded-sm bg-vintage-50">
                   <span className="font-bold text-sm text-vintage-900">{product.rating?.toFixed(1) || "4.8"}</span>
                   <AiFillStar className="text-vintage-600 w-3 h-3" />
                   <span className="text-vintage-400 mx-1">|</span>
                   <span className="text-xs text-vintage-600">{product.rating_count || 124} Ratings</span>
                </div>
             </div>

             {/* Price */}
             <div className="mb-8">
               <div className="flex items-baseline gap-3 mb-1">
                 <span className="text-2xl font-bold font-sans text-vintage-900">${discountedPrice.toFixed(2)}</span>
                 {product.discount_percentage > 0 && (
                   <>
                     <span className="text-lg text-vintage-400 line-through">MRP ${product.price.toFixed(2)}</span>
                     <span className="text-rose-600 font-bold text-sm tracking-wide">({product.discount_percentage}% OFF)</span>
                   </>
                 )}
               </div>
               <p className="text-xs text-green-700 font-semibold uppercase tracking-wider">Inclusive of all taxes</p>
             </div>

             {/* Size Selection */}
             <div className="mb-10">
               <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold text-sm uppercase tracking-widest text-vintage-900">Select Size</h3>
                 <button className="text-rose-700 text-xs font-bold uppercase tracking-widest hover:underline">Size Guide</button>
               </div>
               <div className="flex flex-wrap gap-4">
                 {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                   <button
                     key={size}
                     onClick={() => setSelectedSize(size)}
                     className={`w-14 h-14 flex items-center justify-center border font-sans text-sm transition-colors duration-200 ${
                       selectedSize === size 
                         ? 'border-rose-700 text-rose-700 font-bold bg-rose-50' 
                         : 'border-vintage-300 text-vintage-700 hover:border-vintage-900 hover:text-vintage-900 hover:bg-vintage-50'
                     } rounded-full`}
                   >
                     {size}
                   </button>
                 ))}
               </div>
             </div>

             {/* Actions */}
             <div className="flex gap-4 mb-10">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-rose-700 text-white py-4 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-rose-800 transition-colors shadow-md"
                >
                  <FiShoppingCart className="w-5 h-5" /> Add to Bag
                </button>
                <button 
                  onClick={handleToggleWishlist}
                  className={`w-16 flex items-center justify-center border ${
                    isInWishlist ? 'bg-vintage-100 border-vintage-300 text-rose-600' : 'bg-white border-vintage-300 text-vintage-900 hover:bg-vintage-50'
                  } transition-colors`}
                >
                  <FiHeart className="w-6 h-6" style={{ fill: isInWishlist ? 'currentColor' : 'none' }} />
                </button>
             </div>

             {/* Product Details Section */}
             <div className="border-t border-vintage-100 pt-8">
                <h3 className="font-bold text-sm uppercase tracking-widest text-vintage-900 mb-4 flex items-center gap-2">
                   Product Details
                </h3>
                <p className="text-sm font-sans text-vintage-700 leading-relaxed mb-6">
                  {product.description || "A timeless vintage piece that brings out the cultural heritage seamlessly. Perfectly preserved and sustainably curated for the modern wardrobe."}
                </p>

                <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                   <div>
                     <span className="block text-vintage-500 mb-1">Fabric</span>
                     <span className="text-vintage-900 font-medium">{product.fabric || "Premium Cotton Blend"}</span>
                   </div>
                   <div>
                     <span className="block text-vintage-500 mb-1">Origin</span>
                     <span className="text-vintage-900 font-medium">{product.brand || "Global"}</span>
                   </div>
                   <div>
                     <span className="block text-vintage-500 mb-1">Occasion</span>
                     <span className="text-vintage-900 font-medium">{product.occasion || "Festive/Traditional"}</span>
                   </div>
                   <div>
                     <span className="block text-vintage-500 mb-1">Care</span>
                     <span className="text-vintage-900 font-medium">{product.care_instructions || "Dry clean only"}</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
