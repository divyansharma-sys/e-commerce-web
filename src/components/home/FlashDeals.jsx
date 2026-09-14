import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Clock, ArrowRight } from 'lucide-react';
import { getFlashDeals } from '../../data/products';
import { ProductCard } from '../product/ProductCard';

export const FlashDeals = () => {
  const flashProducts = getFlashDeals().slice(0, 4);

  // Live Countdown Timer (14 hours, 32 mins, 45 secs from load)
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 }; // Reset cycle
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDigit = (num) => String(num).padStart(2, '0');

  return (
    <section className="section flash-deals-root">
      <div className="container">
        {/* Header with Live Ticking Timer */}
        <div className="flash-header-wrap">
          <div className="flash-title-block">
            <div className="flash-badge-pill">
              <Zap size={15} color="#ff1e27" fill="#ff1e27" />
              <span>LIMITED QUANTITY DROPS</span>
            </div>
            <h2 className="flash-heading">Flash Sale: Up to 70% Off</h2>
            <p className="flash-sub">
              Exclusive daily markdown on flagship audio and smart gear before prices reset.
            </p>
          </div>

          {/* Real Working Countdown Clock */}
          <div className="countdown-box">
            <div className="countdown-label">
              <Clock size={16} color="#ff1e27" />
              <span>ENDS IN</span>
            </div>
            <div className="timer-digits-row">
              <div className="digit-block">
                <span className="digit-val">{formatDigit(timeLeft.hours)}</span>
                <span className="digit-lbl">HOURS</span>
              </div>
              <span className="colon-sep">:</span>
              <div className="digit-block">
                <span className="digit-val">{formatDigit(timeLeft.minutes)}</span>
                <span className="digit-lbl">MINS</span>
              </div>
              <span className="colon-sep">:</span>
              <div className="digit-block">
                <span className="digit-val">{formatDigit(timeLeft.seconds)}</span>
                <span className="digit-lbl">SECS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Cards Row */}
        <div className="product-grid">
          {flashProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="flash-footer-cta">
          <Link to="/products" className="btn btn-secondary">
            Explore All Flash Drops <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <style>{`
        .flash-deals-root {
          background: linear-gradient(180deg, #090a10 0%, #11141f 50%, #090a10 100%);
          border-top: 1px solid var(--border-subtle);
          border-bottom: 1px solid var(--border-subtle);
        }
        .flash-header-wrap {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
          margin-bottom: 40px;
        }
        .flash-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 800;
          color: var(--accent-primary);
          background: rgba(255, 30, 39, 0.12);
          border: 1px solid rgba(255, 30, 39, 0.3);
          padding: 4px 12px;
          border-radius: 9999px;
          margin-bottom: 10px;
        }
        .flash-heading {
          font-size: 2.2rem;
          font-weight: 800;
          color: #fff;
          text-transform: uppercase;
        }
        @media (min-width: 768px) {
          .flash-heading {
            font-size: 2.8rem;
          }
        }
        .flash-sub {
          font-size: 0.95rem;
          color: #94a3b8;
          margin-top: 6px;
        }

        .countdown-box {
          background: rgba(18, 21, 32, 0.85);
          border: 1px solid rgba(255, 30, 39, 0.3);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 30, 39, 0.15);
          border-radius: var(--radius-lg);
          padding: 14px 22px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .countdown-label {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 800;
          color: #fff;
          letter-spacing: 0.08em;
        }
        .timer-digits-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .digit-block {
          background: #090a10;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          padding: 6px 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 48px;
        }
        .digit-val {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1.4rem;
          color: #ff1e27;
          line-height: 1;
        }
        .digit-lbl {
          font-size: 0.55rem;
          font-weight: 800;
          color: #94a3b8;
          margin-top: 4px;
          letter-spacing: 0.05em;
        }
        .colon-sep {
          font-weight: 800;
          font-size: 1.2rem;
          color: #64748b;
        }
        .flash-footer-cta {
          display: flex;
          justify-content: center;
          margin-top: 40px;
        }
      `}</style>
    </section>
  );
};
