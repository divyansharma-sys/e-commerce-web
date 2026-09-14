import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, ChevronDown, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { categories } from '../../data/categories';
import { SearchOverlay } from '../search/SearchOverlay';
import { MobileNav } from './MobileNav';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

  const { itemCount, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const { currentUser, isAuthenticated } = useAuth();
  const location = useLocation();

  // Scroll listener for sticky solid transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setIsCategoryDropdownOpen(false);
    setIsMobileNavOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top Ticker Notification Banner */}
      <div className="navbar-top-banner">
        <div className="container banner-inner">
          <span className="banner-badge">HOT DROP</span>
          <span className="banner-text">
            ⚡ FLASH DROP: Extra 20% OFF with code <strong>AURA20</strong> • Free Express Delivery on orders above ₹499
          </span>
          <Link to="/products" className="banner-link">
            Shop Drops &rarr;
          </Link>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className={`navbar-header ${isScrolled ? 'navbar-solid' : 'navbar-transparent'}`}>
        <div className="container navbar-container">
          {/* Left: Mobile Hamburger & Brand Logo */}
          <div className="nav-left">
            <button
              onClick={() => setIsMobileNavOpen(true)}
              className="nav-hamburger-btn"
              aria-label="Open mobile menu"
            >
              <Menu size={24} />
            </button>

            <Link to="/" className="brand-logo-link">
              <span className="logo-icon-svg">
                <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                  <path d="M12 28L24 8L20 22H36L22 42L26 28H12Z" fill="#ff1e27" />
                </svg>
              </span>
              <span className="brand-name">
                AURA<span className="brand-dot">.</span>
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="desktop-nav-links">
            {/* Categories Mega Dropdown */}
            <div
              className="nav-item-dropdown"
              onMouseEnter={() => setIsCategoryDropdownOpen(true)}
              onMouseLeave={() => setIsCategoryDropdownOpen(false)}
            >
              <button className="nav-link-btn">
                Categories <ChevronDown size={15} className={`chevron-icon ${isCategoryDropdownOpen ? 'rotate' : ''}`} />
              </button>

              {isCategoryDropdownOpen && (
                <div className="category-dropdown-panel animate-slide-up">
                  <div className="dropdown-grid">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/products/${cat.slug}`}
                        className="dropdown-cat-item"
                        onClick={() => setIsCategoryDropdownOpen(false)}
                      >
                        <img src={cat.image} alt={cat.name} className="dropdown-cat-img" />
                        <div className="dropdown-cat-info">
                          <span className="dropdown-cat-title">{cat.name}</span>
                          <span className="dropdown-cat-count">{cat.count} Products</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/products/earbuds" className="nav-link">
              TWS Earbuds
            </Link>
            <Link to="/products/headphones" className="nav-link">
              Headphones
            </Link>
            <Link to="/products/smartwatches" className="nav-link">
              Smartwatches
            </Link>
            <Link to="/products/speakers" className="nav-link">
              Speakers
            </Link>
            <Link to="/products/gaming" className="nav-link">
              Gaming
            </Link>
            <Link to="/products" className="nav-link deals-link">
              <Sparkles size={14} /> All Drops
            </Link>
          </nav>

          {/* Right: Actions (Search, Account, Wishlist, Cart) */}
          <div className="nav-actions">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="nav-action-btn search-trigger-btn"
              title="Search Products"
              aria-label="Search"
            >
              <Search size={20} />
              <span className="search-pill-label">Search gear...</span>
            </button>

            {/* Account / Login */}
            <Link
              to={isAuthenticated ? '/profile' : '/login'}
              className="nav-action-btn"
              title={isAuthenticated ? `Profile (${currentUser?.name})` : 'Login'}
              aria-label="Account"
            >
              {isAuthenticated && currentUser?.avatar ? (
                <img src={currentUser.avatar} alt={currentUser.name} className="user-avatar-tiny" />
              ) : (
                <User size={20} />
              )}
            </Link>

            {/* Wishlist */}
            <Link to="/wishlist" className="nav-action-btn" title="Wishlist" aria-label="Wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && <span className="nav-badge-count">{wishlistCount}</span>}
            </Link>

            {/* Cart Drawer Trigger */}
            <button onClick={openCart} className="nav-action-btn cart-btn-action" title="Bag" aria-label="Shopping Bag">
              <ShoppingBag size={20} />
              {itemCount > 0 && <span className="nav-badge-count">{itemCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Search Modal */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Slide-Out Navigation */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        onOpenSearch={() => {
          setIsMobileNavOpen(false);
          setIsSearchOpen(true);
        }}
      />

      <style>{`
        .navbar-top-banner {
          background: #0d0f17;
          border-bottom: 1px solid var(--border-subtle);
          font-size: 0.78rem;
          color: #94a3b8;
          padding: 8px 0;
          position: relative;
          z-index: 1001;
        }
        .banner-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .banner-badge {
          background: var(--accent-primary);
          color: #fff;
          font-weight: 800;
          font-size: 0.68rem;
          padding: 2px 8px;
          border-radius: 4px;
          letter-spacing: 0.05em;
        }
        .banner-text strong {
          color: #fff;
        }
        .banner-link {
          color: var(--accent-primary);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .banner-link:hover {
          color: var(--accent-hover);
        }
        @media (max-width: 640px) {
          .navbar-top-banner {
            display: none;
          }
        }

        .navbar-header {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          height: var(--header-height);
          transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
        }
        .navbar-transparent {
          background: rgba(8, 9, 13, 0.75);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-subtle);
        }
        .navbar-solid {
          background: rgba(10, 12, 18, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-medium);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.7);
        }
        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }
        .nav-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .nav-hamburger-btn {
          display: none;
          background: none;
          color: #fff;
          padding: 4px;
        }
        @media (max-width: 1024px) {
          .nav-hamburger-btn {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
        .brand-logo-link {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .logo-icon-svg {
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 0 10px rgba(255, 30, 39, 0.8));
        }
        .brand-name {
          font-family: 'Outfit', sans-serif;
          font-size: 1.6rem;
          font-weight: 900;
          letter-spacing: -0.03em;
          color: #fff;
        }
        .brand-dot {
          color: var(--accent-primary);
        }

        .desktop-nav-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .desktop-nav-links {
            display: none;
          }
        }
        .nav-link, .nav-link-btn {
          font-size: 0.92rem;
          font-weight: 600;
          color: #cbd5e1;
          display: flex;
          align-items: center;
          gap: 6px;
          background: none;
          padding: 8px 0;
          transition: color 0.2s;
        }
        .nav-link:hover, .nav-link-btn:hover {
          color: #fff;
        }
        .deals-link {
          color: var(--accent-primary) !important;
        }
        .chevron-icon {
          transition: transform 0.2s;
        }
        .chevron-icon.rotate {
          transform: rotate(180deg);
        }

        .nav-item-dropdown {
          position: relative;
        }
        .category-dropdown-panel {
          position: absolute;
          top: 100%;
          left: -50px;
          width: 580px;
          background: #11141f;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-lg);
          padding: 20px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 25px rgba(255, 30, 39, 0.15);
        }
        .dropdown-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .dropdown-cat-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid transparent;
          transition: all 0.2s;
        }
        .dropdown-cat-item:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: var(--border-subtle);
          transform: translateX(4px);
        }
        .dropdown-cat-img {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          object-fit: cover;
        }
        .dropdown-cat-title {
          display: block;
          font-weight: 700;
          color: #fff;
          font-size: 0.88rem;
        }
        .dropdown-cat-count {
          font-size: 0.75rem;
          color: #64748b;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .nav-action-btn {
          position: relative;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-subtle);
          color: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .nav-action-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #fff;
          transform: translateY(-2px);
          border-color: var(--border-medium);
        }
        .search-trigger-btn {
          width: auto;
          border-radius: 9999px;
          padding: 0 16px;
          gap: 10px;
          height: 40px;
        }
        .search-pill-label {
          font-size: 0.85rem;
          color: #94a3b8;
        }
        @media (max-width: 768px) {
          .search-trigger-btn {
            width: 40px;
            padding: 0;
          }
          .search-pill-label {
            display: none;
          }
        }
        .user-avatar-tiny {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        .nav-badge-count {
          position: absolute;
          top: -4px;
          right: -4px;
          background: var(--accent-primary);
          color: #fff;
          font-size: 0.68rem;
          font-weight: 800;
          min-width: 18px;
          height: 18px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          box-shadow: 0 0 8px var(--accent-glow);
        }
      `}</style>
    </>
  );
};
