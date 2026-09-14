import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ShoppingBag, ArrowLeft, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice, getEstimatedDelivery } from '../utils/formatters';

export const CartPage = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    itemCount,
    subtotal,
    productSavings,
    shippingFee,
    couponDiscount,
    grandTotal,
    amountNeededForFreeShipping,
    freeShippingThreshold,
    appliedCoupon,
    applyCouponCode,
    removeCoupon
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      applyCouponCode(couponCode.trim());
      setCouponCode('');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page-empty">
        <div className="container text-center">
          <div className="empty-cart-circle">
            <ShoppingBag size={56} color="#64748b" />
          </div>
          <h2>Your Audio Bag is Empty</h2>
          <p>You haven't added any drops to your bag yet. Explore our latest noise-cancelling arrivals.</p>
          <Link to="/products" className="btn btn-primary">
            Explore All Drops &rarr;
          </Link>
        </div>

        <style>{`
          .cart-page-empty {
            min-height: 70vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #08090d;
            padding: 80px 20px;
          }
          .empty-cart-circle {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.04);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 24px;
          }
          .cart-page-empty h2 {
            font-size: 2rem;
            margin-bottom: 12px;
          }
          .cart-page-empty p {
            color: #94a3b8;
            max-width: 480px;
            margin: 0 auto 32px;
            line-height: 1.6;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="cart-page-root">
      <div className="container">
        {/* Page Header */}
        <div className="cart-page-header">
          <h1 className="cart-page-title">
            Shopping Bag <span className="title-count">({itemCount} items)</span>
          </h1>
          <button onClick={clearCart} className="cart-clear-all-btn">
            <Trash2 size={15} /> Empty Bag
          </button>
        </div>

        {/* Layout Grid */}
        <div className="cart-page-grid">
          {/* Left Column: Cart Items List */}
          <div className="cart-items-column">
            {/* Free Shipping Banner */}
            <div className="cart-free-shipping-card">
              {amountNeededForFreeShipping > 0 ? (
                <p>
                  Add <strong>{formatPrice(amountNeededForFreeShipping)}</strong> more to unlock <strong>FREE Express Shipping</strong>!
                </p>
              ) : (
                <p className="text-success">
                  🎉 <strong>FREE Express Shipping</strong> unlocked! Estimated delivery by {getEstimatedDelivery(2)}.
                </p>
              )}
              <div className="progress-track">
                <div
                  className="progress-bar"
                  style={{
                    width: `${Math.min(100, Math.round(((freeShippingThreshold - amountNeededForFreeShipping) / freeShippingThreshold) * 100))}%`
                  }}
                ></div>
              </div>
            </div>

            {/* Items */}
            <div className="cart-items-card">
              {cart.map((item) => (
                <div key={item.cartItemId} className="cart-row-item">
                  <img src={item.image} alt={item.name} className="cart-row-thumb" />

                  <div className="cart-row-info">
                    <Link to={`/product/${item.productId}`} className="cart-row-title">
                      {item.name}
                    </Link>
                    {item.color && (
                      <span className="cart-row-color">
                        <span className="color-swatch-sm" style={{ backgroundColor: item.color.hex }}></span>
                        {item.color.name}
                      </span>
                    )}
                    <span className="cart-row-unit-price">{formatPrice(item.price)} each</span>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="cart-row-stepper-box">
                    <button
                      onClick={() => updateQuantity(item.cartItemId, -1)}
                      className="stepper-btn"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="stepper-qty">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.cartItemId, 1)}
                      className="stepper-btn"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Item Subtotal & Delete */}
                  <div className="cart-row-total-box">
                    <span className="cart-row-subtotal">{formatPrice(item.price * item.quantity)}</span>
                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="cart-row-del-btn"
                      title="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="continue-shopping-row">
              <Link to="/products" className="continue-link">
                <ArrowLeft size={16} /> Continue Shopping
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary & Coupons */}
          <div className="cart-sidebar-column">
            {/* Coupon Code Card */}
            <div className="cart-card-box">
              <h3 className="sidebar-card-title">
                <Tag size={16} color="#ff1e27" /> Apply Coupon
              </h3>

              {appliedCoupon ? (
                <div className="coupon-active-panel">
                  <div className="coupon-applied-info">
                    <Check size={16} color="#10b981" />
                    <span>
                      Coupon <strong>{appliedCoupon.code}</strong> Applied! ({formatPrice(couponDiscount)} discount)
                    </span>
                  </div>
                  <button onClick={removeCoupon} className="coupon-remove-link">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="coupon-inline-form">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Enter Coupon Code"
                    className="coupon-input"
                  />
                  <button type="submit" className="btn btn-primary btn-coupon-apply">
                    Apply
                  </button>
                </form>
              )}

              {/* Coupon Suggestions */}
              {!appliedCoupon && (
                <div className="coupon-suggestions">
                  <button onClick={() => applyCouponCode('BASS100')} className="coupon-chip">
                    Use <strong>BASS100</strong> (₹100 OFF)
                  </button>
                  <button onClick={() => applyCouponCode('AURA20')} className="coupon-chip">
                    Use <strong>AURA20</strong> (20% OFF)
                  </button>
                </div>
              )}
            </div>

            {/* Price Breakdown Card */}
            <div className="cart-card-box">
              <h3 className="sidebar-card-title">Order Summary</h3>

              <div className="summary-breakdown-list">
                <div className="summary-row">
                  <span>Bag Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {productSavings > 0 && (
                  <div className="summary-row text-success">
                    <span>Retail Savings</span>
                    <span>- {formatPrice(productSavings)}</span>
                  </div>
                )}
                {couponDiscount > 0 && (
                  <div className="summary-row text-success">
                    <span>Coupon Discount ({appliedCoupon?.code})</span>
                    <span>- {formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Estimated Delivery</span>
                  <span>{shippingFee === 0 ? <strong className="text-success">FREE</strong> : formatPrice(shippingFee)}</span>
                </div>
                <div className="summary-row total-row">
                  <span>Total Amount</span>
                  <span className="grand-total-val">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="btn btn-primary btn-checkout-main"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <div className="trust-footer-line">
                <ShieldCheck size={16} color="#10b981" />
                <span>Safe & Secure 256-Bit SSL Encrypted Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cart-page-root {
          min-height: 100vh;
          background: #08090d;
          padding: 48px 0 96px;
        }
        .cart-page-header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 32px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 16px;
        }
        .cart-page-title {
          font-size: 2.2rem;
          font-weight: 900;
          color: #fff;
        }
        .title-count {
          font-size: 1.2rem;
          color: #94a3b8;
          font-weight: 600;
        }
        .cart-clear-all-btn {
          background: none;
          color: #94a3b8;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }
        .cart-clear-all-btn:hover {
          color: #ef4444;
        }

        .cart-page-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }
        @media (min-width: 1024px) {
          .cart-page-grid {
            grid-template-columns: 1.6fr 1fr;
          }
        }

        /* Free Shipping Card */
        .cart-free-shipping-card {
          background: rgba(255, 30, 39, 0.08);
          border: 1px solid rgba(255, 30, 39, 0.25);
          border-radius: var(--radius-lg);
          padding: 16px 20px;
          margin-bottom: 24px;
        }
        .cart-free-shipping-card p {
          font-size: 0.88rem;
          color: #cbd5e1;
          margin-bottom: 8px;
        }
        .cart-free-shipping-card strong {
          color: #fff;
        }
        .text-success {
          color: #10b981 !important;
        }
        .progress-track {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
        }
        .progress-bar {
          height: 100%;
          background: var(--accent-gradient);
          border-radius: 3px;
          transition: width 0.3s;
        }

        .cart-items-card {
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 12px 24px;
          display: flex;
          flex-direction: column;
        }
        .cart-row-item {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 20px 0;
          border-bottom: 1px solid var(--border-subtle);
        }
        .cart-row-item:last-child {
          border-bottom: none;
        }
        .cart-row-thumb {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-md);
          object-fit: cover;
          background: #161926;
        }
        .cart-row-info {
          flex: 1;
        }
        .cart-row-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: #fff;
          display: block;
          margin-bottom: 4px;
          transition: color 0.2s;
        }
        .cart-row-title:hover {
          color: var(--accent-primary);
        }
        .cart-row-color {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          color: #94a3b8;
          margin-bottom: 4px;
        }
        .color-swatch-sm {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .cart-row-unit-price {
          font-size: 0.8rem;
          color: #64748b;
        }

        .cart-row-stepper-box {
          display: flex;
          align-items: center;
          background: #161926;
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
          padding: 2px 6px;
        }
        .stepper-btn {
          background: none;
          color: #cbd5e1;
          padding: 6px 10px;
        }
        .stepper-btn:hover {
          color: #fff;
        }
        .stepper-qty {
          font-weight: 800;
          color: #fff;
          min-width: 20px;
          text-align: center;
        }

        .cart-row-total-box {
          text-align: right;
          min-width: 100px;
        }
        .cart-row-subtotal {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1.2rem;
          color: #fff;
          display: block;
          margin-bottom: 6px;
        }
        .cart-row-del-btn {
          background: none;
          color: #64748b;
          transition: color 0.2s;
        }
        .cart-row-del-btn:hover {
          color: #ef4444;
        }

        .continue-shopping-row {
          margin-top: 24px;
        }
        .continue-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #94a3b8;
          font-size: 0.9rem;
          font-weight: 600;
        }
        .continue-link:hover {
          color: #fff;
        }

        /* Sidebar Cards */
        .cart-card-box {
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 24px;
          margin-bottom: 24px;
        }
        .sidebar-card-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .coupon-inline-form {
          display: flex;
          gap: 8px;
        }
        .coupon-input {
          flex: 1;
          background: #141724;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 10px 14px;
          color: #fff;
          font-size: 0.9rem;
        }
        .btn-coupon-apply {
          padding: 10px 18px;
          font-size: 0.88rem;
        }
        .coupon-active-panel {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: var(--radius-md);
          padding: 10px 14px;
        }
        .coupon-applied-info {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: #fff;
        }
        .coupon-remove-link {
          background: none;
          color: #ef4444;
          font-weight: 700;
          font-size: 0.75rem;
        }
        .coupon-suggestions {
          display: flex;
          gap: 8px;
          margin-top: 12px;
          flex-wrap: wrap;
        }
        .coupon-chip {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          border-radius: 6px;
          padding: 4px 10px;
          color: #94a3b8;
          font-size: 0.75rem;
          transition: all 0.2s;
        }
        .coupon-chip:hover {
          border-color: var(--accent-primary);
          color: #fff;
        }

        .summary-breakdown-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 0.95rem;
        }
        .total-row {
          border-top: 1px solid var(--border-subtle);
          padding-top: 14px;
          margin-top: 6px;
          color: #fff;
          font-size: 1.15rem;
          font-weight: 800;
        }
        .grand-total-val {
          font-family: 'Outfit', sans-serif;
          font-size: 1.5rem;
          color: #fff;
        }
        .btn-checkout-main {
          width: 100%;
          padding: 16px;
          font-size: 1.05rem;
          margin-bottom: 14px;
        }
        .trust-footer-line {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 0.75rem;
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
};
