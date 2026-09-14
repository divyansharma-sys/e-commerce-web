import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Truck, Package, ArrowRight, Home } from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatPrice } from '../utils/formatters';

export const OrderSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order;

  // Trigger celebration confetti on mount
  useEffect(() => {
    window.scrollTo(0, 0);

    const end = Date.now() + 1.2 * 1000;
    const colors = ['#ff1e27', '#00f0ff', '#ffffff', '#ffd700'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  const orderId = order?.id || 'AUR-892410-X';
  const deliveryEstimate = order?.deliveryDate || 'Within 2 Business Days';
  const totalPaid = order?.total ? formatPrice(order.total) : '₹1,499';

  return (
    <div className="order-success-root">
      <div className="container success-container text-center">
        {/* Animated Checkmark Badge */}
        <div className="success-icon-wrap animate-float">
          <div className="icon-pulse-glow"></div>
          <CheckCircle size={64} color="#10b981" />
        </div>

        <span className="success-status-tag">ORDER CONFIRMED & SECURED</span>
        <h1 className="success-headline">Welcome to the AURA Tribe!</h1>
        <p className="success-sublead">
          Your gear is being tested, packed, and primed for fast dispatch. A confirmation message with live tracking link has been sent to your phone.
        </p>

        {/* Order Details Summary Card */}
        <div className="order-summary-box glass-panel">
          <div className="order-top-meta">
            <div>
              <span className="meta-lbl">ORDER ID</span>
              <strong className="order-id-txt">{orderId}</strong>
            </div>
            <div>
              <span className="meta-lbl">ESTIMATED DELIVERY</span>
              <strong className="order-date-txt">{deliveryEstimate}</strong>
            </div>
            <div>
              <span className="meta-lbl">TOTAL AMOUNT</span>
              <strong className="order-amount-txt">{totalPaid}</strong>
            </div>
          </div>

          {/* Delivery Step Tracker */}
          <div className="order-tracking-stepper">
            <div className="tracker-node done">
              <span className="node-dot">✓</span>
              <span className="node-text">Order Placed</span>
            </div>
            <div className="tracker-line done"></div>
            <div className="tracker-node active">
              <span className="node-dot">📦</span>
              <span className="node-text">Packing Gear</span>
            </div>
            <div className="tracker-line"></div>
            <div className="tracker-node">
              <span className="node-dot">🚚</span>
              <span className="node-text">Out for Delivery</span>
            </div>
          </div>

          {/* Items Purchased List */}
          {order?.items && order.items.length > 0 && (
            <div className="ordered-items-list">
              <h4>Items in this drop:</h4>
              <div className="ordered-items-grid">
                {order.items.map((it, idx) => (
                  <div key={idx} className="ordered-item-card">
                    <img src={it.image} alt={it.name} className="ordered-item-img" />
                    <div className="ordered-item-info">
                      <span className="ordered-name">{it.name}</span>
                      <span className="ordered-sub">Qty: {it.quantity} • {formatPrice(it.price)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="success-actions-row">
          <Link to="/products" className="btn btn-primary btn-success-action">
            Continue Shopping <ArrowRight size={18} />
          </Link>
          <Link to="/orders" className="btn btn-secondary btn-success-action">
            <Package size={18} /> View All Orders
          </Link>
          <Link to="/" className="btn btn-glass btn-success-action">
            <Home size={18} /> Back to Home
          </Link>
        </div>
      </div>

      <style>{`
        .order-success-root {
          min-height: 85vh;
          background: radial-gradient(circle at center, #101420 0%, #08090d 80%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 20px 96px;
        }
        .success-container {
          max-width: 760px;
          margin: 0 auto;
        }
        .success-icon-wrap {
          position: relative;
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
        }
        .icon-pulse-glow {
          position: absolute;
          inset: -12px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, transparent 70%);
          animation: pulse 2s infinite;
        }
        .success-status-tag {
          font-size: 0.8rem;
          font-weight: 800;
          color: #10b981;
          letter-spacing: 0.12em;
          display: inline-block;
          margin-bottom: 12px;
        }
        .success-headline {
          font-size: 2.5rem;
          font-weight: 900;
          color: #fff;
          margin-bottom: 12px;
        }
        @media (min-width: 768px) {
          .success-headline {
            font-size: 3.2rem;
          }
        }
        .success-sublead {
          color: #94a3b8;
          font-size: 1.05rem;
          line-height: 1.6;
          margin-bottom: 40px;
        }

        .order-summary-box {
          padding: 32px;
          margin-bottom: 40px;
          text-align: left;
        }
        .order-top-meta {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 20px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 24px;
          margin-bottom: 28px;
        }
        @media (min-width: 600px) {
          .order-top-meta {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .meta-lbl {
          display: block;
          font-size: 0.72rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.06em;
          margin-bottom: 4px;
        }
        .order-id-txt {
          font-family: monospace;
          color: var(--accent-primary);
          font-size: 1.15rem;
        }
        .order-date-txt {
          color: #fff;
          font-size: 1.05rem;
        }
        .order-amount-txt {
          font-family: 'Outfit', sans-serif;
          color: #10b981;
          font-size: 1.25rem;
        }

        .order-tracking-stepper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          padding: 0 10px;
        }
        .tracker-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }
        .node-dot {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #191c28;
          border: 1px solid var(--border-subtle);
          color: #cbd5e1;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .tracker-node.done .node-dot {
          background: #10b981;
          border-color: #10b981;
          color: #fff;
        }
        .tracker-node.active .node-dot {
          border-color: var(--accent-primary);
          background: rgba(255, 30, 39, 0.2);
        }
        .node-text {
          font-size: 0.75rem;
          font-weight: 700;
          color: #cbd5e1;
        }
        .tracker-line {
          flex: 1;
          height: 2px;
          background: rgba(255, 255, 255, 0.1);
          margin: 0 8px;
        }
        .tracker-line.done {
          background: #10b981;
        }

        .ordered-items-list h4 {
          font-size: 0.95rem;
          margin-bottom: 12px;
          color: #fff;
        }
        .ordered-items-grid {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ordered-item-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          padding: 10px 14px;
          border-radius: var(--radius-md);
        }
        .ordered-item-img {
          width: 44px;
          height: 44px;
          border-radius: 6px;
          object-fit: cover;
        }
        .ordered-item-info {
          flex: 1;
        }
        .ordered-name {
          display: block;
          font-size: 0.9rem;
          font-weight: 700;
          color: #fff;
        }
        .ordered-sub {
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .success-actions-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .btn-success-action {
          padding: 14px 28px;
          font-size: 0.95rem;
        }
      `}</style>
    </div>
  );
};
