import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, MapPin, Package, LogOut, Plus, ShieldCheck, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/formatters';

export const ProfilePage = () => {
  const { currentUser, logout, orders, addAddress } = useAuth();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddr, setNewAddr] = useState({
    fullName: '',
    phone: '',
    pincode: '',
    addressLine: '',
    city: '',
    state: ''
  });

  if (!currentUser) {
    return (
      <div className="profile-logged-out">
        <div className="container text-center">
          <h2>Please sign in to view your profile</h2>
          <Link to="/login" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (newAddr.fullName && newAddr.pincode && newAddr.addressLine) {
      addAddress(newAddr);
      setShowAddressModal(false);
      setNewAddr({ fullName: '', phone: '', pincode: '', addressLine: '', city: '', state: '' });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="profile-page-root">
      <div className="container">
        {/* Profile Banner */}
        <div className="profile-banner-card glass-panel">
          <img src={currentUser.avatar} alt={currentUser.name} className="profile-avatar-large" />
          <div className="profile-info-block">
            <h1 className="profile-user-name">{currentUser.name}</h1>
            <span className="profile-sub-text">{currentUser.email} • {currentUser.phone}</span>
            <span className="member-badge">⚡ AURA VIP TRIBE MEMBER</span>
          </div>

          <button onClick={handleLogout} className="btn btn-secondary btn-logout-action">
            <LogOut size={16} /> Logout
          </button>
        </div>

        {/* 3 Overview Stat Cards */}
        <div className="profile-stats-grid">
          <Link to="/orders" className="profile-stat-box">
            <Package size={24} color="#ff1e27" />
            <div>
              <span className="stat-num">{orders.length}</span>
              <span className="stat-lbl">Active & Past Orders</span>
            </div>
          </Link>

          <Link to="/wishlist" className="profile-stat-box">
            <Heart size={24} color="#00f0ff" />
            <div>
              <span className="stat-num">{wishlistCount}</span>
              <span className="stat-lbl">Wishlist Saved Drops</span>
            </div>
          </Link>

          <div className="profile-stat-box">
            <ShieldCheck size={24} color="#10b981" />
            <div>
              <span className="stat-num">Active</span>
              <span className="stat-lbl">1-Year Doorstep Warranty</span>
            </div>
          </div>
        </div>

        {/* Addresses Section */}
        <div className="profile-section-card">
          <div className="section-head-bar">
            <h3>Saved Delivery Addresses</h3>
            <button onClick={() => setShowAddressModal(true)} className="btn btn-primary btn-sm-add">
              <Plus size={16} /> Add Address
            </button>
          </div>

          <div className="addresses-grid">
            {currentUser.addresses && currentUser.addresses.length > 0 ? (
              currentUser.addresses.map((addr) => (
                <div key={addr.id} className="address-card-item">
                  <div className="addr-top">
                    <strong>{addr.fullName}</strong>
                    {addr.isDefault && <span className="default-pill">DEFAULT</span>}
                  </div>
                  <p>{addr.addressLine}</p>
                  <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                  <span className="addr-phone">Phone: {addr.phone}</span>
                </div>
              ))
            ) : (
              <p className="no-address-text">No delivery addresses saved yet.</p>
            )}
          </div>
        </div>

        {/* Recent Orders Snippet */}
        <div className="profile-section-card">
          <div className="section-head-bar">
            <h3>Recent Orders</h3>
            <Link to="/orders" className="view-all-link">
              View All Orders ({orders.length}) &rarr;
            </Link>
          </div>

          <div className="recent-orders-list">
            {orders.slice(0, 2).map((ord) => (
              <div key={ord.id} className="order-snippet-row">
                <div>
                  <span className="snippet-ord-id">{ord.id}</span>
                  <span className="snippet-ord-date">Placed on {ord.date}</span>
                </div>
                <div>
                  <span className="snippet-status-badge">{ord.status}</span>
                </div>
                <span className="snippet-total">{formatPrice(ord.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Address Modal */}
      {showAddressModal && (
        <div className="modal-backdrop" onClick={() => setShowAddressModal(false)}>
          <div className="modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Delivery Address</h3>
            <form onSubmit={handleSaveAddress} className="modal-form">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  value={newAddr.fullName}
                  onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                  placeholder="Full name"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  value={newAddr.phone}
                  onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                  placeholder="10-digit mobile"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">PIN Code</label>
                <input
                  type="text"
                  maxLength="6"
                  value={newAddr.pincode}
                  onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                  placeholder="6-digit PIN"
                  className="form-input"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input
                  type="text"
                  value={newAddr.addressLine}
                  onChange={(e) => setNewAddr({ ...newAddr, addressLine: e.target.value })}
                  placeholder="House/flat, street, area"
                  className="form-input"
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowAddressModal(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .profile-page-root {
          min-height: 100vh;
          background: #08090d;
          padding: 40px 0 96px;
        }
        .profile-banner-card {
          padding: 32px;
          border-radius: var(--radius-xl);
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }
        .profile-avatar-large {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid var(--accent-primary);
        }
        .profile-info-block {
          flex: 1;
        }
        .profile-user-name {
          font-size: 1.8rem;
          margin-bottom: 4px;
        }
        .profile-sub-text {
          font-size: 0.9rem;
          color: #94a3b8;
          display: block;
          margin-bottom: 8px;
        }
        .member-badge {
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent-primary);
          background: rgba(255, 30, 39, 0.12);
          border: 1px solid rgba(255, 30, 39, 0.3);
          padding: 3px 10px;
          border-radius: 9999px;
        }
        .btn-logout-action {
          padding: 10px 20px;
          font-size: 0.85rem;
        }

        .profile-stats-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 16px;
          margin-bottom: 36px;
        }
        @media (min-width: 640px) {
          .profile-stats-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .profile-stat-box {
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: border-color 0.2s;
        }
        .profile-stat-box:hover {
          border-color: var(--border-medium);
        }
        .stat-num {
          font-family: 'Outfit', sans-serif;
          font-size: 1.6rem;
          font-weight: 800;
          color: #fff;
          display: block;
          line-height: 1;
        }
        .stat-lbl {
          font-size: 0.8rem;
          color: #94a3b8;
          margin-top: 4px;
          display: block;
        }

        .profile-section-card {
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 28px;
          margin-bottom: 28px;
        }
        .section-head-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 14px;
        }
        .btn-sm-add {
          padding: 8px 16px;
          font-size: 0.85rem;
        }
        .view-all-link {
          color: var(--accent-primary);
          font-size: 0.85rem;
          font-weight: 700;
        }

        .addresses-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 16px;
        }
        @media (min-width: 640px) {
          .addresses-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .address-card-item {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-subtle);
          padding: 16px;
          border-radius: var(--radius-md);
        }
        .addr-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
          color: #fff;
        }
        .default-pill {
          font-size: 0.65rem;
          font-weight: 800;
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          padding: 2px 6px;
          border-radius: 4px;
        }
        .address-card-item p {
          font-size: 0.85rem;
          color: #94a3b8;
          margin-bottom: 4px;
        }
        .addr-phone {
          font-size: 0.8rem;
          color: #64748b;
        }

        .recent-orders-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .order-snippet-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-subtle);
          padding: 14px 18px;
          border-radius: var(--radius-md);
        }
        .snippet-ord-id {
          display: block;
          font-family: monospace;
          color: #fff;
          font-weight: 700;
        }
        .snippet-ord-date {
          font-size: 0.78rem;
          color: #94a3b8;
        }
        .snippet-status-badge {
          font-size: 0.75rem;
          font-weight: 800;
          color: #10b981;
          background: rgba(16, 185, 129, 0.12);
          padding: 4px 10px;
          border-radius: 4px;
        }
        .snippet-total {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          color: #fff;
          font-size: 1.1rem;
        }

        /* Modal */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 20px;
        }
        .modal-content {
          background: #111420;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-xl);
          padding: 32px;
          max-width: 480px;
          width: 100%;
        }
        .modal-content h3 {
          margin-bottom: 20px;
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 24px;
        }
      `}</style>
    </div>
  );
};
