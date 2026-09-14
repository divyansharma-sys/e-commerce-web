import React from 'react';
import { Star } from 'lucide-react';

export const Rating = ({ rating = 4.5, reviewCount = null, size = 14, showCount = true }) => {
  return (
    <div className="rating-pill">
      <div className="stars-group">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={star <= Math.round(rating) ? '#f59e0b' : 'none'}
            color={star <= Math.round(rating) ? '#f59e0b' : '#64748b'}
            strokeWidth={2}
          />
        ))}
      </div>
      <span className="rating-number">{Number(rating).toFixed(1)}</span>
      {showCount && reviewCount && (
        <span className="review-count">({Number(reviewCount).toLocaleString('en-IN')})</span>
      )}

      <style>{`
        .rating-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .stars-group {
          display: inline-flex;
          align-items: center;
          gap: 2px;
        }
        .rating-number {
          color: #f1f5f9;
        }
        .review-count {
          color: var(--text-muted);
          font-weight: 500;
          font-size: 0.75rem;
        }
      `}</style>
    </div>
  );
};
