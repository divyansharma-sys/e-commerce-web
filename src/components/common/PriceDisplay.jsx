import React from 'react';
import { formatPrice } from '../../utils/formatters';

export const PriceDisplay = ({ price, originalPrice, discount = null, size = 'md' }) => {
  const calculatedDiscount = discount || (originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0);

  return (
    <div className={`price-display-wrap price-size-${size}`}>
      <span className="current-price">{formatPrice(price)}</span>

      {originalPrice && originalPrice > price && (
        <>
          <span className="original-mrp">{formatPrice(originalPrice)}</span>
          {calculatedDiscount > 0 && (
            <span className="discount-pill">{calculatedDiscount}% OFF</span>
          )}
        </>
      )}

      <style>{`
        .price-display-wrap {
          display: inline-flex;
          align-items: baseline;
          gap: 8px;
          flex-wrap: wrap;
        }
        .current-price {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          color: var(--text-white);
        }
        .original-mrp {
          font-size: 0.85em;
          text-decoration: line-through;
          color: var(--text-muted);
          font-weight: 500;
        }
        .discount-pill {
          font-size: 0.72em;
          font-weight: 800;
          color: #10b981;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 2px 6px;
          border-radius: 4px;
        }
        .price-size-sm .current-price { font-size: 1.05rem; }
        .price-size-md .current-price { font-size: 1.35rem; }
        .price-size-lg .current-price { font-size: 2rem; }
        .price-size-xl .current-price { font-size: 2.5rem; }
      `}</style>
    </div>
  );
};
