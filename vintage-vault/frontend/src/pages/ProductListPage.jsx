import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProductStore, useCartStore, useWishlistStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import toast from 'react-hot-toast';
import { FiFilter, FiX } from 'react-icons/fi';

const ProductListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading, fetchProducts } = useProductStore();
  const { addToCart } = useCartStore();
  const { wishlist, toggleWishlist } = useWishlistStore();
  
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    region: searchParams.get('region') || '',
    priceRange: '',
    sort: searchParams.get('sort') || 'newest',
  });

  useEffect(() => {
    const params = {
      search: searchParams.get('search') || '',
      category: filters.category || undefined,
      region: filters.region || undefined,
      ordering: filters.sort === 'price_low' ? 'price' : filters.sort === 'price_high' ? '-price' : '-created_at',
    };

    Object.keys(params).forEach((key) => params[key] === undefined && delete params[key]);
    fetchProducts(params);
  }, [filters, searchParams, fetchProducts]);

  const handleAddToCart = async (product) => {
    const success = await addToCart(product);
    if (success) {
      toast.success('Added to bag!');
    }
  };

  const isInWishlist = (productId) => wishlist.some((p) => p.id === productId);

  // Filter Options
  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'saree', label: 'Saree' },
    { value: 'kurta', label: 'Kurta' },
    { value: 'lehenga', label: 'Lehenga' },
    { value: 'sherwani', label: 'Sherwani' },
    { value: 'dupatta', label: 'Dupatta' },
    { value: 'jacket', label: 'Jacket' },
    { value: 'gown', label: 'Gown' },
    { value: 'dhoti', label: 'Dhoti' }
  ];

  const regions = [
    { value: '', label: 'All Regions' },
    { value: 'india', label: 'India' },
    { value: 'japan', label: 'Japan' },
    { value: 'africa', label: 'Africa' },
    { value: 'middle_east', label: 'Middle East' }
  ];

  return (
    <div className="bg-vintage-50 min-h-screen">
      {/* Top Banner */}
      <div className="bg-vintage-900 border-b border-vintage-300 py-10 px-4 text-center">
         <h1 className="text-3xl md:text-5xl font-serif text-white tracking-wide mb-2">Vintage Collection</h1>
         <p className="text-vintage-200 font-sans text-sm md:text-base">Explore heritage pieces curated from around the world.</p>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex justify-between items-center bg-white p-4 border border-vintage-200">
           <button onClick={() => setShowMobileFilters(true)} className="flex items-center gap-2 font-bold text-vintage-800 uppercase text-sm tracking-wider">
             <FiFilter /> Filters
           </button>
           <div className="text-sm text-vintage-600 font-bold">{products.length} items</div>
        </div>

        {/* Filters Sidebar */}
        <aside className={`fixed inset-0 z-50 bg-white md:bg-transparent md:static md:w-64 lg:w-72 flex-shrink-0 transition-transform duration-300 overflow-y-auto ${showMobileFilters ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} md:block`}>
          <div className="p-6 md:p-0">
            <div className="flex justify-between items-center mb-6 md:hidden">
              <h2 className="text-xl font-serif font-bold text-vintage-900">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)} className="text-vintage-600 p-2"><FiX size={24} /></button>
            </div>

            <div className="hidden md:flex justify-between items-end mb-6 border-b border-vintage-200 pb-2">
              <h3 className="text-lg font-serif font-bold text-vintage-900">Filters</h3>
              <button 
                onClick={() => setFilters({category: '', region: '', priceRange: '', sort: 'newest'})}
                className="text-xs uppercase font-bold text-rose-700 hover:text-rose-900 transition-colors"
              >
                Clear All
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-8 border-b border-vintage-200 pb-6">
              <h4 className="font-bold text-sm uppercase tracking-wider text-vintage-800 mb-4">Category</h4>
              <div className="space-y-3">
                {categories.map((cat) => (
                  <label key={cat.value} className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === cat.value}
                      onChange={() => setFilters({ ...filters, category: cat.value })}
                      className="form-radio h-4 w-4 text-vintage-800 focus:ring-vintage-800 border-vintage-300"
                    />
                    <span className="ml-3 text-sm text-vintage-700 group-hover:text-vintage-900">{cat.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Region Filter */}
            <div className="mb-8 border-b border-vintage-200 pb-6">
              <h4 className="font-bold text-sm uppercase tracking-wider text-vintage-800 mb-4">Region</h4>
              <div className="space-y-3">
                {regions.map((reg) => (
                   <label key={reg.value} className="flex items-center cursor-pointer group">
                    <input
                      type="radio"
                      name="region"
                      checked={filters.region === reg.value}
                      onChange={() => setFilters({ ...filters, region: reg.value })}
                      className="form-radio h-4 w-4 text-vintage-800 focus:ring-vintage-800 border-vintage-300"
                    />
                    <span className="ml-3 text-sm text-vintage-700 group-hover:text-vintage-900">{reg.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort Filter */}
            <div className="mb-8">
              <h4 className="font-bold text-sm uppercase tracking-wider text-vintage-800 mb-4">Sort By</h4>
              <select
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                className="mt-1 block w-full pl-3 pr-10 py-3 text-base border-vintage-300 focus:outline-none focus:ring-vintage-500 focus:border-vintage-500 sm:text-sm rounded-none bg-white text-vintage-900 appearance-none shadow-sm"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Popularity</option>
              </select>
            </div>
            
            <div className="md:hidden mt-8">
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="w-full bg-vintage-900 text-white py-3 font-bold uppercase tracking-widest text-sm"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </aside>

        {/* Products Grid Section */}
        <div className="flex-1">
          <div className="hidden md:flex justify-between items-center mb-6">
            <h2 className="text-xl font-serif text-vintage-900">
              {searchParams.get('search') ? `Search Results for "${searchParams.get('search')}"` : 'All Products'}
            </h2>
            <p className="text-sm text-vintage-500 font-bold">{products.length} items</p>
          </div>

          {loading ? (
             <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
               <SkeletonLoader count={12} />
             </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={toggleWishlist}
                  isInWishlist={isInWishlist(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center bg-white p-16 border border-vintage-200 text-center">
              <h3 className="text-2xl font-serif text-vintage-900 mb-2">No pieces found</h3>
              <p className="text-vintage-500 text-sm max-w-md mx-auto mb-6">We couldn't find any vintage wear matching your current filters. Try adjusting your search criteria.</p>
              <button 
                onClick={() => setFilters({category: '', region: '', priceRange: '', sort: 'newest'})}
                className="border border-vintage-800 text-vintage-800 px-6 py-2 text-sm font-bold uppercase tracking-widest hover:bg-vintage-800 hover:text-white transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;
