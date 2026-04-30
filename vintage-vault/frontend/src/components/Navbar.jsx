import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingCart, FiHeart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useAuthStore, useCartStore } from '../store/useStore';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { cart } = useCartStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemCount = cart?.items?.length || 0;

  return (
    <nav className="sticky top-0 z-50 w-full bg-vintage-50 border-b border-vintage-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-vintage-900 leading-none">
              SM<br/><span className="text-vintage-600 text-xl">Couture</span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex flex-1 justify-center px-8">
            <div className="flex space-x-8 items-center">
              <Link to="/products?category=men" className="text-vintage-800 hover:text-vintage-500 font-medium transition-colors duration-200 text-sm uppercase tracking-wide">Men</Link>
              <Link to="/products?category=women" className="text-vintage-800 hover:text-vintage-500 font-medium transition-colors duration-200 text-sm uppercase tracking-wide">Women</Link>
              <Link to="/products?category=ethnic" className="text-vintage-800 hover:text-vintage-500 font-medium transition-colors duration-200 text-sm uppercase tracking-wide">Ethnic</Link>
              <Link to="/products?category=vintage" className="text-vintage-800 hover:text-vintage-500 font-medium transition-colors duration-200 text-sm uppercase tracking-wide text-rose-800">Vintage</Link>
              <Link to="/products?category=global" className="text-vintage-800 hover:text-vintage-500 font-medium transition-colors duration-200 text-sm uppercase tracking-wide">Global Wear</Link>
            </div>
          </div>

          {/* Search Bar & Right Menu */}
          <div className="flex items-center space-x-6">
            
            <form onSubmit={handleSearch} className="hidden lg:flex items-center relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-vintage-400 group-focus-within:text-vintage-600" />
              </div>
              <input
                type="text"
                placeholder="Search vintage wear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-64 pl-10 pr-3 py-2 border border-vintage-300 rounded-full leading-5 bg-vintage-100 placeholder-vintage-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-vintage-500 focus:border-vintage-500 sm:text-sm transition-all duration-300"
              />
            </form>

            <div className="flex items-center space-x-5">
              
              {/* Profile */}
              <div className="relative group/user">
                {isAuthenticated ? (
                  <button className="flex flex-col items-center justify-center text-vintage-800 hover:text-vintage-600 focus:outline-none">
                    <FiUser className="w-5 h-5 mb-1" />
                    <span className="text-[10px] font-bold uppercase hidden md:block">Profile</span>
                  </button>
                ) : (
                  <Link to="/login" className="flex flex-col items-center justify-center text-vintage-800 hover:text-vintage-600">
                    <FiUser className="w-5 h-5 mb-1" />
                    <span className="text-[10px] font-bold uppercase hidden md:block">Login</span>
                  </Link>
                )}
                
                {isAuthenticated && (
                  <div className="absolute right-0 w-48 mt-2 origin-top-right bg-white border border-vintage-200 shadow-lg rounded-md invisible opacity-0 group-hover/user:visible group-hover/user:opacity-100 transition-all duration-200">
                    <div className="py-1">
                      <div className="px-4 py-2 border-b border-vintage-100">
                        <p className="text-sm font-medium text-vintage-900 border-b border-dashed pb-1">Hello, {user?.first_name || user?.username}</p>
                      </div>
                      <Link to="/orders" className="block px-4 py-2 text-sm text-vintage-700 hover:bg-vintage-50 hover:text-vintage-900">My Orders</Link>
                      <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-vintage-700 hover:bg-vintage-50 hover:text-vintage-900">Logout</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist */}
              <Link to="/wishlist" className="flex flex-col items-center justify-center text-vintage-800 hover:text-vintage-600 relative">
                <FiHeart className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-bold uppercase hidden md:block">Wishlist</span>
              </Link>

              {/* Cart */}
              <Link to="/cart" className="flex flex-col items-center justify-center text-vintage-800 hover:text-vintage-600 relative">
                <FiShoppingCart className="w-5 h-5 mb-1" />
                <span className="text-[10px] font-bold uppercase hidden md:block">Cart</span>
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 right-2 md:-right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
            
            {/* Mobile menu button */}
            <div className="flex md:hidden items-center ml-2">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-vintage-800 focus:outline-none">
                {mobileMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'} bg-vintage-50 border-t border-vintage-200`}>
        <div className="px-2 pt-2 pb-3 space-y-1">
          <form onSubmit={handleSearch} className="px-3 py-2">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-vintage-300 rounded-md shadow-sm bg-white placeholder-vintage-400 focus:outline-none focus:ring-vintage-500 focus:border-vintage-500 sm:text-sm"
            />
          </form>
          <Link to="/products?category=men" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-vintage-800 hover:text-vintage-900 hover:bg-vintage-100">Men</Link>
          <Link to="/products?category=women" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-vintage-800 hover:text-vintage-900 hover:bg-vintage-100">Women</Link>
          <Link to="/products?category=ethnic" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-vintage-800 hover:text-vintage-900 hover:bg-vintage-100">Ethnic</Link>
          <Link to="/products?category=vintage" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-vintage-800 hover:text-vintage-900 hover:bg-vintage-100">Vintage</Link>
          <Link to="/products?category=global" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-vintage-800 hover:text-vintage-900 hover:bg-vintage-100">Global Wear</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
