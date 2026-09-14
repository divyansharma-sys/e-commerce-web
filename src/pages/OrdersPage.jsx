import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Truck, CheckCircle2, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatters';

export const OrdersPage = () => {
  const { orders } = useAuth();

  if (!orders || orders.length === 0) {
    return (
      <div className="orders-empty-root">
        <div className="container text-center">
          <div className="empty-order-circle">
            <Package size={56} color="#64748b" />
          </div>
          <h2>No orders placed yet</h2>
          <p>You haven't ordered any audio drops yet. Explore our bestsellers with 1-Year Doorstep Warranty.</p>
          <Link to="/products" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Shop Best Drops &rarr;
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page-root">
      <div className="container">
        <div className="orders-header-bar">
          <h1 className="orders-title">Your Audio Orders</h1>
          <span className="orders-count-tag">{orders.length} Orders Placed</span>
        </div>

        <div className="orders-list-stack">
          {orders.map((order) => (
            <div key={order.id} className="order-main-card glass-panel">
              {/* Top Order Meta */}
              <div className="order-meta-header">
                <div className="meta-left">
                  <div>
                    <span className="meta-sub">ORDER PLACED</span>
                    <span className="meta-val">{order.date}</span>
                  </div>
                  <div>
                    <span className="meta-sub">TOTAL PAID</span>
                    <span className="meta-val text-success">{formatPrice(order.total)}</span>
                  </div>
                  <div>
                    <span className="meta-sub">ORDER ID</span>
                    <span className="meta-val order-id-font">{order.id}</span>
                  </div>
                </div>

                <div className="meta-status">
                  <span className="status-pill-badge">{order.status}</span>
                </div>
              </div>

              {/* Visual Delivery Stepper Tracker */}
              <div className="order-tracker-timeline">
                <div className={`track-node ${order.trackingStep >= 1 ? 'done' : ''}`}>
                  <div className="node-icon-circle">✓</div>
                  <span className="node-title">Order Placed</span>
                </div>
                <div className={`track-line ${order.trackingStep >= 2 ? 'done' : ''}`}></div>
                <div className={`track-node ${order.trackingStep >= 2 ? 'done' : ''}`}>
                  <div className="node-icon-circle">📦</div>
                  <span className="node-title">Packed</span>
                </div>
                <div className={`track-line ${order.trackingStep >= 3 ? 'done' : ''}`}></div>
                <div className={`track-node ${order.trackingStep >= 3 ? 'done' : ''}`}>
                  <div className="node-icon-circle">🚚</div>
                  <span className="node-title">Shipped</span>
                </div>
                <div className={`track-line ${order.trackingStep >= 4 ? 'done' : ''}`}></div>
                <div className={`track-node ${order.trackingStep >= 4 ? 'done' : ''}`}>
                  <div className="node-icon-circle">🏠</div>
                  <span className="node-title">Delivered</span>
                </div>
              </div>

              {/* Items List */}
              <div className="order-items-sublist">
                {order.items?.map((item, idx) => (
                  <div key={idx} className="order-sub-item">
                    <img src={item.image} alt={item.name} className="order-item-thumb" />
                    <div className="order-item-desc">
                      <Link to={`/product/${item.id || item.productId}`} className="order-item-name">
                        {item.name}
                      </Link>
                      <span className="order-item-qty">
                        Qty: {item.quantity} {item.color ? `• Color: ${item.color.name || item.color}` : ''}
                      </span>
                      <span className="order-item-price">{formatPrice(item.price)}</span>
                    </div>
                    <Link to={`/product/${item.id || item.productId}`} className="btn btn-secondary btn-reorder">
                      View Product
                    </Link>
                  </div>
                ))}
              </div>

              {/* Footer with Delivery info & payment */}
              <div className="order-card-footer">
                <div className="order-footer-addr">
                  <span>Delivered to: <strong>{order.shippingAddress || order.deliveryAddress}</strong></span>
                  <span>Payment Method: <strong>{order.paymentMethod}</strong></span>
                </div>
                <div className="order-warranty-badge">
                  <ShieldCheck size={16} color="#10b981" />
                  <span>1-Year Direct Doorstep Warranty Active</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .orders-page-root {
          min-height: 100vh;
          background: #08090d;
          padding: 40px 0 96px;
        }
        .orders-empty-root {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .empty-order-circle {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.04);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .orders-header-bar {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 32px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 16px;
        }
        .orders-title {
          font-size: 2.2rem;
          font-weight: 900;
          color: #fff;
        }
        .orders-count-tag {
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .orders-list-stack {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .order-main-card {
          border-radius: var(--radius-xl);
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          overflow: hidden;
        }
        .order-meta-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #141724;
          padding: 18px 24px;
          border-bottom: 1px solid var(--border-subtle);
          flex-wrap: wrap;
          gap: 16px;
        }
        .meta-left {
          display: flex;
          gap: 32px;
          flex-wrap: wrap;
        }
        .meta-sub {
          display: block;
          font-size: 0.7rem;
          font-weight: 800;
          color: #64748b;
          letter-spacing: 0.06em;
          margin-bottom: 2px;
        }
        .meta-val {
          font-size: 0.92rem;
          color: #fff;
          font-weight: 700;
        }
        .order-id-font {
          font-family: monospace;
          color: var(--accent-primary);
        }
        .status-pill-badge {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.05em;
        }

        .order-tracker-timeline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 32px;
          border-bottom: 1px solid var(--border-subtle);
        }
        @media (max-width: 600px) {
          .order-tracker-timeline {
            padding: 16px;
          }
        }
        .track-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }
        .node-icon-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #181b28;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          border: 1px solid var(--border-subtle);
        }
        .track-node.done .node-icon-circle {
          background: #10b981;
          color: #fff;
          border-color: #10b981;
        }
        .node-title {
          font-size: 0.75rem;
          font-weight: 700;
          color: #94a3b8;
        }
        .track-node.done .node-title {
          color: #fff;
        }
        .track-line {
          flex: 1;
          height: 2px;
          background: rgba(255, 255, 255, 0.1);
          margin: 0 8px;
        }
        .track-line.done {
          background: #10b981;
        }

        .order-items-sublist {
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .order-sub-item {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .order-item-thumb {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-md);
          object-fit: cover;
          background: #161926;
        }
        .order-item-desc {
          flex: 1;
        }
        .order-item-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: #fff;
          display: block;
          margin-bottom: 4px;
        }
        .order-item-qty {
          font-size: 0.78rem;
          color: #94a3b8;
          display: block;
          margin-bottom: 4px;
        }
        .order-item-price {
          font-weight: 800;
          color: #fff;
          font-size: 0.95rem;
        }
        .btn-reorder {
          padding: 8px 16px;
          font-size: 0.85rem;
        }

        .order-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 24px;
          background: rgba(255, 255, 255, 0.02);
          border-top: 1px solid var(--border-subtle);
          font-size: 0.82rem;
          color: #94a3b8;
          flex-wrap: wrap;
          gap: 12px;
        }
        .order-footer-addr {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .order-footer-addr strong {
          color: #cbd5e1;
        }
        .order-warranty-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #10b981;
          font-weight: 700;
        }
      `}</style>
    </div>
  );
};
