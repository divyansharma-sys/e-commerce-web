import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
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

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCouponCode(couponInput.trim());
      setCouponInput('');
    }
  };

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  const progressPercent = Math.min(100, Math.round(((freeShippingThreshold - amountNeededForFreeShipping) / freeShippingThreshold) * 100));

  return (
    <div className="cart-drawer-backdrop" onClick={closeCart}>
      <div className="cart-drawer-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title">
            <ShoppingBag size={20} color="#ff1e27" />
            <h3>Your Bag ({itemCount})</h3>
          </div>
          <button onClick={closeCart} className="cart-close-btn" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="cart-shipping-banner">
          {amountNeededForFreeShipping > 0 ? (
            <p className="shipping-text">
              Add <strong>{formatPrice(amountNeededForFreeShipping)}</strong> more to get <strong>FREE Express Shipping</strong>!
            </p>
          ) : (
            <p className="shipping-text text-success">
              🎉 <strong>Congratulations!</strong> You unlocked FREE Express Shipping!
            </p>
          )}
          <div className="shipping-progress-bar">
            <div className="shipping-progress-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>

        {/* Cart Items or Empty State */}
        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div className="cart-empty-wrap">
              <div className="empty-bag-icon">
                <ShoppingBag size={48} color="#64748b" />
              </div>
              <h4>Your bag is currently empty</h4>
              <p>Looks like you haven't plugged into any new audio gear yet.</p>
              <button
                onClick={() => {
                  closeCart();
                  navigate('/products');
                }}
                className="btn btn-primary"
              >
                Shop Bestsellers
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.cartItemId} className="cart-item-row">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    {item.color && (
                      <span className="cart-item-color">
                        <span className="color-swatch-mini" style={{ backgroundColor: item.color.hex }}></span>
                        {item.color.name}
                      </span>
                    )}
                    <div className="cart-item-pricing">
                      <span className="cart-item-price">{formatPrice(item.price)}</span>
                      {item.originalPrice && (
                        <span className="cart-item-mrp">{formatPrice(item.originalPrice)}</span>
                      )}
                    </div>
                  </div>

                  {/* Quantity Stepper & Remove */}
                  <div className="cart-item-actions">
                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="cart-remove-icon"
                      title="Remove"
                    >
                      <Trash2 size={16} />
                    </button>

                    <div className="cart-qty-stepper">
                      <button
                        onClick={() => updateQuantity(item.cartItemId, -1)}
                        className="stepper-btn"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="stepper-val">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.cartItemId, 1)}
                        className="stepper-btn"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Coupon & Checkout */}
        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            {/* Coupon Section */}
            <div className="cart-coupon-box">
              {appliedCoupon ? (
                <div className="coupon-active-badge">
                  <div className="coupon-badge-text">
                    <Tag size={15} color="#10b981" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied ({formatPrice(couponDiscount)} saved)</span>
                  </div>
                  <button onClick={removeCoupon} className="coupon-remove-btn">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="coupon-form">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Enter Coupon (e.g. BASS100, AURA20)"
                    className="coupon-input"
                  />
                  <button type="submit" className="coupon-btn">
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="cart-summary-breakdown">
              <div className="summary-line">
                <span>Cart Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {productSavings > 0 && (
                <div className="summary-line text-success">
                  <span>Total Discount</span>
                  <span>- {formatPrice(productSavings)}</span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="summary-line text-success">
                  <span>Coupon Discount</span>
                  <span>- {formatPrice(couponDiscount)}</span>
                </div>
              )}
              <div className="summary-line">
                <span>Shipping Fee</span>
                <span>{shippingFee === 0 ? <strong className="text-success">FREE</strong> : formatPrice(shippingFee)}</span>
              </div>
              <div className="summary-line total-line">
                <span>Grand Total</span>
                <span className="total-amount">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Checkout Action */}
            <button onClick={handleCheckout} className="btn btn-primary btn-checkout-drawer">
              Proceed to Checkout <ArrowRight size={18} />
            </button>

            <div className="cart-trust-badge">
              <ShieldCheck size={16} color="#10b981" />
              <span>100% Secure Checkout with 1-Year Warranty</span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .cart-drawer-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(4, 5, 8, 0.8);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          justify-content: flex-end;
        }
        .cart-drawer-panel {
          width: 100%;
          max-width: 440px;
          height: 100%;
          background: #0f1118;
          border-left: 1px solid var(--border-medium);
          display: flex;
          flex-direction: column;
          box-shadow: -10px 0 40px rgba(0, 0, 0, 0.8);
          animation: drawerSlide 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes drawerSlide {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .cart-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-subtle);
          background: #141722;
        }
        .cart-header-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cart-header-title h3 {
          font-size: 1.25rem;
          margin: 0;
        }
        .cart-close-btn {
          background: rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .cart-close-btn:hover {
          color: #fff;
          background: rgba(255, 255, 255, 0.15);
        }
        .cart-shipping-banner {
          background: rgba(255, 30, 39, 0.08);
          border-bottom: 1px solid rgba(255, 30, 39, 0.2);
          padding: 12px 24px;
        }
        .shipping-text {
          font-size: 0.8rem;
          color: #cbd5e1;
          margin-bottom: 6px;
        }
        .shipping-text strong {
          color: #fff;
        }
        .text-success {
          color: #10b981 !important;
        }
        .shipping-progress-bar {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
        }
        .shipping-progress-fill {
          height: 100%;
          background: var(--accent-gradient);
          border-radius: 3px;
          transition: width 0.3s ease;
        }
        .cart-drawer-body {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
        }
        .cart-empty-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          padding: 40px 20px;
        }
        .empty-bag-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.04);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }
        .cart-empty-wrap h4 {
          font-size: 1.25rem;
          margin-bottom: 8px;
        }
        .cart-empty-wrap p {
          font-size: 0.9rem;
          color: #94a3b8;
          margin-bottom: 24px;
        }
        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .cart-item-row {
          display: flex;
          gap: 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          padding: 12px;
          border-radius: var(--radius-md);
        }
        .cart-item-img {
          width: 70px;
          height: 70px;
          border-radius: 8px;
          object-fit: cover;
          background: #141724;
        }
        .cart-item-details {
          flex: 1;
        }
        .cart-item-name {
          font-size: 0.95rem;
          color: #fff;
          margin-bottom: 4px;
          line-height: 1.25;
        }
        .cart-item-color {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: #94a3b8;
          margin-bottom: 6px;
        }
        .color-swatch-mini {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        .cart-item-pricing {
          display: flex;
          align-items: baseline;
          gap: 8px;
        }
        .cart-item-price {
          font-weight: 800;
          color: #fff;
          font-size: 1rem;
        }
        .cart-item-mrp {
          font-size: 0.75rem;
          color: #64748b;
          text-decoration: line-through;
        }
        .cart-item-actions {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: flex-end;
        }
        .cart-remove-icon {
          background: none;
          color: #64748b;
          transition: color 0.2s;
        }
        .cart-remove-icon:hover {
          color: #ef4444;
        }
        .cart-qty-stepper {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-subtle);
          border-radius: 6px;
          padding: 2px 6px;
        }
        .stepper-btn {
          background: none;
          color: #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
        }
        .stepper-btn:hover {
          color: #fff;
        }
        .stepper-val {
          font-size: 0.85rem;
          font-weight: 700;
          color: #fff;
          min-width: 16px;
          text-align: center;
        }
        .cart-drawer-footer {
          border-top: 1px solid var(--border-subtle);
          background: #131622;
          padding: 20px 24px;
        }
        .cart-coupon-box {
          margin-bottom: 16px;
        }
        .coupon-form {
          display: flex;
          gap: 8px;
        }
        .coupon-input {
          flex: 1;
          background: #0b0d14;
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
          padding: 10px 14px;
          color: #fff;
          font-size: 0.85rem;
        }
        .coupon-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid var(--border-subtle);
          color: #fff;
          font-weight: 700;
          font-size: 0.85rem;
          padding: 0 16px;
          border-radius: 8px;
          transition: all 0.2s;
        }
        .coupon-btn:hover {
          background: var(--accent-primary);
        }
        .coupon-active-badge {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 0.8rem;
          color: #fff;
        }
        .coupon-badge-text {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .coupon-remove-btn {
          background: none;
          color: #ef4444;
          font-weight: 700;
          font-size: 0.75rem;
        }
        .cart-summary-breakdown {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
          font-size: 0.9rem;
        }
        .summary-line {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
        }
        .total-line {
          border-top: 1px solid var(--border-subtle);
          padding-top: 10px;
          margin-top: 4px;
          color: #fff;
          font-size: 1.1rem;
          font-weight: 800;
        }
        .total-amount {
          color: #fff;
          font-family: 'Outfit', sans-serif;
          font-size: 1.3rem;
        }
        .btn-checkout-drawer {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
          margin-bottom: 12px;
        }
        .cart-trust-badge {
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
