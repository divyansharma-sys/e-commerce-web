import React from 'react';
import { Link } from 'react-router-dom';
import { X, Search, User, Heart, ShoppingBag, ChevronRight, Sparkles, Shield, Truck, HelpCircle } from 'lucide-react';
import { categories } from '../../data/categories';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';

export const MobileNav = ({ isOpen, onClose, onOpenSearch }) => {
  const { currentUser, isAuthenticated } = useAuth();
  const { wishlistCount } = useWishlist();

  if (!isOpen) return null;

  return (
    <div className="mobile-nav-backdrop" onClick={onClose}>
      <div className="mobile-nav-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="mobile-drawer-header">
          <div className="mobile-brand">
            <span className="logo-icon-svg">
              <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
                <path d="M12 28L24 8L20 22H36L22 42L26 28H12Z" fill="#ff1e27" />
              </svg>
            </span>
            <span className="brand-name">AURA.</span>
          </div>

          <button onClick={onClose} className="mobile-close-btn" aria-label="Close navigation">
            <X size={22} />
          </button>
        </div>

        {/* User Status Bar */}
        <div className="mobile-user-status">
          {isAuthenticated ? (
            <Link to="/profile" onClick={onClose} className="mobile-user-card">
              <img src={currentUser?.avatar} alt={currentUser?.name} className="user-avatar" />
              <div>
                <span className="user-greeting">Welcome back,</span>
                <span className="user-fullname">{currentUser?.name}</span>
              </div>
              <ChevronRight size={18} className="chevron-icon" />
            </Link>
          ) : (
            <div className="mobile-auth-buttons">
              <Link to="/login" onClick={onClose} className="btn btn-primary btn-mobile-auth">
                Sign In
              </Link>
              <Link to="/register" onClick={onClose} className="btn btn-secondary btn-mobile-auth">
                Create Account
              </Link>
            </div>
          )}
        </div>

        {/* Search Bar Action */}
        <div className="mobile-search-section">
          <button onClick={onOpenSearch} className="mobile-search-btn">
            <Search size={18} color="#ff1e27" />
            <span>Search audio, watches, speakers...</span>
          </button>
        </div>

        {/* Navigation Categories */}
        <div className="mobile-drawer-scroll">
          <div className="mobile-nav-group">
            <span className="mobile-group-title">EXPLORE CATEGORIES</span>
            <div className="mobile-cats-list">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products/${cat.slug}`}
                  onClick={onClose}
                  className="mobile-cat-row"
                >
                  <img src={cat.image} alt={cat.name} className="mobile-cat-thumb" />
                  <span className="mobile-cat-name">{cat.name}</span>
                  <span className="mobile-cat-badge">{cat.count}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="mobile-nav-group">
            <span className="mobile-group-title">SHOP DROPS</span>
            <Link to="/products" onClick={onClose} className="mobile-link-row highlight">
              <Sparkles size={18} color="#ff1e27" />
              <span>All Featured Products</span>
              <ChevronRight size={16} />
            </Link>
            <Link to="/wishlist" onClick={onClose} className="mobile-link-row">
              <Heart size={18} color="#cbd5e1" />
              <span>Wishlist ({wishlistCount})</span>
              <ChevronRight size={16} />
            </Link>
            <Link to="/orders" onClick={onClose} className="mobile-link-row">
              <Truck size={18} color="#cbd5e1" />
              <span>Track Orders</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          {/* Help & Assurance */}
          <div className="mobile-nav-group mobile-assurance-box">
            <div className="assurance-item">
              <Shield size={16} color="#10b981" />
              <span>1 Year Replacement Warranty</span>
            </div>
            <div className="assurance-item">
              <Truck size={16} color="#00f0ff" />
              <span>Free Express Delivery Available</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .mobile-nav-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(4, 5, 8, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
        }
        .mobile-nav-drawer {
          width: 85%;
          max-width: 340px;
          height: 100%;
          background: #0d0f17;
          border-right: 1px solid var(--border-medium);
          display: flex;
          flex-direction: column;
          box-shadow: 10px 0 40px rgba(0, 0, 0, 0.8);
          animation: slideFromLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes slideFromLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .mobile-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .mobile-brand {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .mobile-brand .brand-name {
          font-size: 1.4rem;
          font-weight: 900;
        }
        .mobile-close-btn {
          background: none;
          color: #94a3b8;
          padding: 4px;
        }
        .mobile-user-status {
          padding: 16px 20px;
          background: #141724;
          border-bottom: 1px solid var(--border-subtle);
        }
        .mobile-user-card {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #fff;
        }
        .mobile-user-card .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
        }
        .user-greeting {
          display: block;
          font-size: 0.75rem;
          color: #94a3b8;
        }
        .user-fullname {
          font-weight: 700;
          font-size: 0.95rem;
        }
        .mobile-user-card .chevron-icon {
          margin-left: auto;
          color: #64748b;
        }
        .mobile-auth-buttons {
          display: flex;
          gap: 10px;
        }
        .btn-mobile-auth {
          flex: 1;
          padding: 8px 12px;
          font-size: 0.85rem;
        }
        .mobile-search-section {
          padding: 12px 20px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .mobile-search-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          background: #141724;
          border: 1px solid var(--border-subtle);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          color: #94a3b8;
          font-size: 0.85rem;
          text-align: left;
        }
        .mobile-drawer-scroll {
          flex: 1;
          overflow-y: auto;
          padding: 16px 20px;
        }
        .mobile-nav-group {
          margin-bottom: 24px;
        }
        .mobile-group-title {
          display: block;
          font-size: 0.7rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.1em;
          margin-bottom: 10px;
        }
        .mobile-cats-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .mobile-cat-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 10px;
          border-radius: var(--radius-md);
          transition: background 0.2s;
        }
        .mobile-cat-row:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .mobile-cat-thumb {
          width: 34px;
          height: 34px;
          border-radius: 6px;
          object-fit: cover;
        }
        .mobile-cat-name {
          flex: 1;
          font-size: 0.9rem;
          font-weight: 600;
          color: #e2e8f0;
        }
        .mobile-cat-badge {
          font-size: 0.75rem;
          color: #64748b;
          background: rgba(255, 255, 255, 0.05);
          padding: 2px 6px;
          border-radius: 4px;
        }
        .mobile-link-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 10px;
          border-radius: var(--radius-md);
          color: #e2e8f0;
          font-size: 0.92rem;
          font-weight: 600;
          transition: background 0.2s;
        }
        .mobile-link-row:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .mobile-link-row.highlight {
          color: var(--accent-primary);
        }
        .mobile-link-row span {
          flex: 1;
        }
        .mobile-assurance-box {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .assurance-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.75rem;
          color: #cbd5e1;
        }
      `}</style>
    </div>
  );
};
