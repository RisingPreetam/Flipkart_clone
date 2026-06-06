import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, FiChevronDown, FiLogOut, FiPackage, FiMapPin, FiShield } from 'react-icons/fi';
import Logo from './Logo';
import SearchBar from './SearchBar';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const profileRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-flipkart-blue sticky top-0 z-50 shadow-nav">
      <div className="page-container">
        <div className="flex items-center gap-4 h-14 md:h-16">
          {/* Mobile menu toggle */}
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>

          {/* Logo */}
          <Link to="/" className="shrink-0" onClick={() => setMobileMenuOpen(false)}>
            <Logo />
          </Link>

          {/* Search - hidden on small mobile */}
          <div className="hidden sm:flex flex-1">
            <SearchBar />
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Login/Profile */}
            {isAuthenticated ? (
              <div ref={profileRef} className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-1.5 px-4 py-2 text-white font-medium text-sm hover:bg-white/10 rounded-sm transition-colors"
                >
                  <FiUser size={16} />
                  <span className="max-w-[100px] truncate">{user?.name?.split(' ')[0]}</span>
                  <FiChevronDown size={14} className={`transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-sm shadow-modal animate-slide-down overflow-hidden">
                    <div className="px-4 py-3 bg-flipkart-gray-50 border-b">
                      <p className="font-semibold text-flipkart-gray-700 text-sm">{user?.name}</p>
                      <p className="text-xs text-flipkart-gray-400">{user?.email}</p>
                    </div>
                    <Link to="/profile" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-flipkart-gray-600 hover:bg-flipkart-gray-50 transition-colors">
                      <FiUser size={15} /> My Profile
                    </Link>
                    <Link to="/orders" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-flipkart-gray-600 hover:bg-flipkart-gray-50 transition-colors">
                      <FiPackage size={15} /> Orders
                    </Link>
                    <Link to="/wishlist" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-flipkart-gray-600 hover:bg-flipkart-gray-50 transition-colors">
                      <FiHeart size={15} /> Wishlist
                    </Link>
                    <Link to="/addresses" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-flipkart-gray-600 hover:bg-flipkart-gray-50 transition-colors">
                      <FiMapPin size={15} /> Saved Addresses
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm text-flipkart-blue hover:bg-flipkart-blue-light transition-colors">
                        <FiShield size={15} /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => { logout(); setProfileMenuOpen(false); navigate('/'); }}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-flipkart-red hover:bg-red-50 transition-colors border-t"
                    >
                      <FiLogOut size={15} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="px-8 py-1.5 bg-white text-flipkart-blue font-semibold text-sm rounded-sm hover:bg-flipkart-gray-50 transition-colors"
              >
                Login
              </Link>
            )}

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative flex items-center gap-1.5 px-3 py-2 text-white font-medium text-sm hover:bg-white/10 rounded-sm transition-colors"
            >
              <FiHeart size={16} />
              <span className="hidden xl:inline">Wishlist</span>
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 left-5 xl:left-auto xl:-top-0.5 xl:-right-1 bg-flipkart-yellow text-flipkart-gray-800 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 px-3 py-2 text-white font-medium text-sm hover:bg-white/10 rounded-sm transition-colors"
            >
              <FiShoppingCart size={16} />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 left-5 bg-flipkart-yellow text-flipkart-gray-800 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile Cart Icon */}
          <div className="flex lg:hidden items-center gap-2 ml-auto">
            <Link to="/wishlist" className="relative text-white p-2">
              <FiHeart size={20} />
              {wishlistItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-flipkart-yellow text-flipkart-gray-800 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative text-white p-2">
              <FiShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-flipkart-yellow text-flipkart-gray-800 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-2">
          <SearchBar />
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div className="overlay lg:hidden" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed top-14 left-0 w-72 h-[calc(100vh-3.5rem)] bg-white z-50 shadow-modal animate-slide-in-left overflow-y-auto lg:hidden">
            {isAuthenticated ? (
              <div className="p-4 bg-flipkart-blue text-white">
                <p className="font-semibold">{user?.name}</p>
                <p className="text-sm text-white/70">{user?.email}</p>
              </div>
            ) : (
              <div className="p-4 border-b">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="btn-primary w-full text-center block">
                  Login / Sign Up
                </Link>
              </div>
            )}
            <nav className="py-2">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-flipkart-gray-600 hover:bg-flipkart-gray-50">Home</Link>
              <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-flipkart-gray-600 hover:bg-flipkart-gray-50">All Products</Link>
              {isAuthenticated && (
                <>
                  <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-flipkart-gray-600 hover:bg-flipkart-gray-50">My Profile</Link>
                  <Link to="/orders" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-flipkart-gray-600 hover:bg-flipkart-gray-50">My Orders</Link>
                  <Link to="/addresses" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-flipkart-gray-600 hover:bg-flipkart-gray-50">Saved Addresses</Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-flipkart-blue font-medium hover:bg-flipkart-blue-light">Admin Dashboard</Link>
                  )}
                  <button
                    onClick={() => { logout(); setMobileMenuOpen(false); navigate('/'); }}
                    className="block w-full text-left px-4 py-3 text-flipkart-red hover:bg-red-50 border-t"
                  >
                    Logout
                  </button>
                </>
              )}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
