import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore, useCartStore, useWishlistStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';
import SkeletonLoader from '../components/SkeletonLoader';
import toast from 'react-hot-toast';

const HomePage = () => {
  const { products, loading, fetchProducts } = useProductStore();
  const { addToCart } = useCartStore();
  const { wishlist, toggleWishlist } = useWishlistStore();

  useEffect(() => {
    fetchProducts({ limit: 12 });
  }, [fetchProducts]);

  const featured = products?.slice(0, 8) || [];
  const trending = products?.slice(8, 12) || [];

  const handleAddToCart = async (product) => {
    const success = await addToCart(product);
    if (success) {
      toast.success('Added to bag!');
    } else {
      toast.error('Failed to add to bag');
    }
  };

  const handleToggleWishlist = async (product) => {
    const isAdded = await toggleWishlist(product);
    toast.success(isAdded ? 'Added to wishlist' : 'Removed from wishlist');
  };

  const isInWishlist = (productId) => wishlist.some((p) => p.id === productId);

  return (
    <div className="bg-vintage-50 min-h-screen pb-12 overflow-x-hidden">
      {/* Hero Banner Multi-cultural */}
      <section className="relative w-full h-[70vh] sm:h-[80vh] bg-vintage-900 border-b border-vintage-300 flex items-center justify-center overflow-hidden">
        {/* Subtle patterned overlay could go here */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        {/* We can simulate a collage or large hero image. Using a wide attractive placeholder layout */}
        <div className="absolute inset-0 z-0 flex w-full h-full opacity-60">
           <div className="w-1/4 h-full bg-[url('https://images.unsplash.com/photo-1583391733958-650fac5eb369')] bg-cover bg-center"></div>
           <div className="w-1/4 h-full bg-[url('https://images.unsplash.com/photo-1544440539-724391e6eb6e')] bg-cover bg-center"></div>
           <div className="w-1/4 h-full bg-[url('https://images.unsplash.com/photo-1574315042827-d5abfbab08e2')] bg-cover bg-center"></div>
           <div className="w-1/4 h-full bg-[url('https://images.unsplash.com/photo-1508215885820-4585e5610d29')] bg-cover bg-center"></div>
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <span className="text-vintage-200 font-sans tracking-[0.3em] uppercase text-xs md:text-sm mb-4 block font-semibold drop-shadow-md">
            The World's Heritage in One Place
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 drop-shadow-lg leading-tight">
            Timeless Fashion <br/> <span className="italic text-vintage-300">From Every Culture</span>
          </h1>
          <p className="text-vintage-100 font-sans text-sm md:text-lg mb-10 max-w-2xl mx-auto drop-shadow-md font-light leading-relaxed">
            Curated vintage garments and traditional wear from India, Japan, Africa, and the Middle East. Step into the past.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/products" className="bg-white text-vintage-900 px-8 py-4 font-sans font-bold uppercase tracking-widest hover:bg-vintage-200 transition-colors duration-300 text-sm shadow-xl">
              Explore Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-vintage-900 mb-3">Global Heritage</h2>
          <div className="w-24 h-1 bg-vintage-300 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {[
            { title: "Indian Ethnic", img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c", query: "india" },
            { title: "Western Vintage", img: "https://images.unsplash.com/photo-1550614000-4b95d4ed79ea", query: "vintage" },
            { title: "Asian Traditional", img: "https://images.unsplash.com/photo-1502444381712-42173163359d", query: "asia" },
            { title: "African Heritage", img: "https://images.unsplash.com/photo-1533083391741-69239ba79b0c", query: "africa" }
          ].map((cat, idx) => (
            <Link to={`/products?search=${cat.query}`} key={idx} className="group overflow-hidden relative aspect-[3/4] sm:aspect-[4/5] object-cover cursor-pointer">
              <img src={cat.img + "?q=80&w=400&auto=format&fit=crop"} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-vintage-900/90 via-vintage-900/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-serif text-white text-xl md:text-2xl mb-1">{cat.title}</h3>
                <span className="font-sans text-vintage-300 text-xs uppercase tracking-widest font-semibold group-hover:text-white transition-colors duration-300">Shop Now →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-10 border-b border-vintage-200 pb-4">
          <div>
            <h2 className="text-3xl font-serif text-vintage-900 mb-2">Editor's Picks</h2>
            <p className="text-vintage-600 font-sans text-sm">Finest selections handpicked for you</p>
          </div>
          <Link to="/products" className="text-sm font-bold uppercase tracking-widest text-vintage-800 hover:text-vintage-500 transition-colors hidden sm:block">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
             <SkeletonLoader count={8} />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                isInWishlist={isInWishlist(product.id)}
              />
            ))}
          </div>
        )}
        <div className="mt-8 text-center sm:hidden">
            <Link to="/products" className="inline-block border border-vintage-800 text-vintage-800 px-6 py-3 text-sm font-bold uppercase tracking-widest hover:bg-vintage-800 hover:text-white transition-colors">
              View All
            </Link>
        </div>
      </section>

      {/* Trending Section */}
      <section className="bg-vintage-100 py-16 md:py-24 mt-12 border-t border-vintage-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-vintage-900 mb-3">Trending Vintage Picks</h2>
            <div className="w-24 h-1 bg-vintage-300 mx-auto mb-4"></div>
            <p className="text-vintage-600 font-sans max-w-2xl mx-auto">Most loved global historical pieces this month.</p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <SkeletonLoader count={4} />
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
               {trending.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  isInWishlist={isInWishlist(product.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-vintage-900 text-vintage-200 py-16 mt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-vintage-800 pb-12 mb-8">
            <div className="col-span-1 md:col-span-1">
               <h1 className="font-serif text-3xl font-bold tracking-tight text-white leading-none mb-4">
                 Vintage<br/><span className="text-vintage-400 text-xl">Vault</span>
               </h1>
               <p className="font-sans text-sm text-vintage-400 leading-loose">
                 Preserving global heritage through timeless fashion. We bring traditional wear from every corner of the world right to your closet.
               </p>
            </div>
            <div>
              <h4 className="font-sans font-bold text-white uppercase tracking-wider mb-6 text-sm">Shop Categories</h4>
              <ul className="space-y-3 text-sm font-sans">
                <li><Link to="/products?search=indian" className="hover:text-white transition-colors block">Indian Ethnic</Link></li>
                <li><Link to="/products?search=japanese" className="hover:text-white transition-colors block">Japanese Kimonos</Link></li>
                <li><Link to="/products?search=african" className="hover:text-white transition-colors block">African Heritage</Link></li>
                <li><Link to="/products?search=middleeast" className="hover:text-white transition-colors block">Middle Eastern Kaftans</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans font-bold text-white uppercase tracking-wider mb-6 text-sm">Customer Care</h4>
              <ul className="space-y-3 text-sm font-sans">
                <li><Link to="/contact" className="hover:text-white transition-colors block">Contact Us</Link></li>
                <li><Link to="/shipping" className="hover:text-white transition-colors block">Shipping & Returns</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors block">FAQs</Link></li>
                <li><Link to="/size-guide" className="hover:text-white transition-colors block">Size Guide</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans font-bold text-white uppercase tracking-wider mb-6 text-sm">Join Our Newsletter</h4>
              <p className="font-sans text-sm text-vintage-400 mb-4">Subscribe for early access to our vintage drops and cultural stories.</p>
              <form className="flex">
                <input type="email" placeholder="Your email address" className="w-full px-4 py-2 bg-vintage-800 text-white placeholder-vintage-500 border border-vintage-700 focus:outline-none focus:border-vintage-400 font-sans text-sm" />
                <button type="button" className="bg-white text-vintage-900 px-4 py-2 font-bold uppercase tracking-wider text-sm hover:bg-vintage-200 transition-colors">
                  Join
                </button>
              </form>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-xs font-sans text-vintage-500">
            <p>&copy; {new Date().getFullYear()} Vintage Vault by SM Couture. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-white transition-colors">Instagram</a>
               <a href="#" className="hover:text-white transition-colors">Pinterest</a>
               <a href="#" className="hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
