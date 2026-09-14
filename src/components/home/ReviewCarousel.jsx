import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote } from 'lucide-react';
import { customerReviews } from '../../data/reviews';

export const ReviewCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? customerReviews.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === customerReviews.length - 1 ? 0 : prev + 1));
  };

  // Auto-advance every 6 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, []);

  const review = customerReviews[currentIndex];

  return (
    <section className="section review-section-root">
      <div className="container">
        <div className="review-header text-center">
          <span className="section-tag">VERIFIED BASSHEADS</span>
          <h2 className="section-heading">Loved By 2 Million+ Ears</h2>
          <p className="section-subtitle center-sub">
            Real stories from real creators, gamers, and audiophiles across India.
          </p>
        </div>

        <div className="review-card-container">
          <div className="review-main-card glass-panel">
            <Quote size={48} className="quote-watermark" />

            {/* Stars */}
            <div className="review-stars-row">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>

            {/* Title & Body */}
            <h3 className="review-headline">"{review.title}"</h3>
            <p className="review-paragraph">{review.text}</p>

            {/* Author Meta */}
            <div className="review-author-meta">
              <img src={review.avatar} alt={review.name} className="author-photo" />
              <div className="author-text-info">
                <div className="author-name-row">
                  <span className="author-name">{review.name}</span>
                  {review.verified && (
                    <span className="verified-buyer-badge">
                      <CheckCircle2 size={13} color="#10b981" /> Verified Buyer
                    </span>
                  )}
                </div>
                <span className="author-sub">{review.city} • Purchased {review.product}</span>
              </div>
            </div>
          </div>

          {/* Carousel Arrows & Dots */}
          <div className="carousel-nav-bar">
            <button onClick={prevSlide} className="carousel-arrow-btn" aria-label="Previous review">
              <ChevronLeft size={20} />
            </button>

            <div className="carousel-dots-group">
              {customerReviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`dot-pill ${currentIndex === idx ? 'active' : ''}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button onClick={nextSlide} className="carousel-arrow-btn" aria-label="Next review">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .review-section-root {
          background: #090a10;
        }
        .review-header {
          text-align: center;
          margin-bottom: 48px;
        }
        .review-card-container {
          max-width: 820px;
          margin: 0 auto;
        }
        .review-main-card {
          position: relative;
          padding: 44px 40px;
          border-radius: var(--radius-xl);
          background: rgba(18, 21, 32, 0.8);
          border: 1px solid var(--border-medium);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
        }
        @media (max-width: 640px) {
          .review-main-card {
            padding: 28px 20px;
          }
        }
        .quote-watermark {
          position: absolute;
          top: 24px;
          right: 28px;
          color: rgba(255, 30, 39, 0.12);
        }
        .review-stars-row {
          display: flex;
          gap: 4px;
          margin-bottom: 16px;
        }
        .review-headline {
          font-size: 1.5rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 14px;
          line-height: 1.3;
        }
        @media (min-width: 768px) {
          .review-headline {
            font-size: 1.75rem;
          }
        }
        .review-paragraph {
          font-size: 1.05rem;
          line-height: 1.65;
          color: #cbd5e1;
          margin-bottom: 28px;
        }
        .review-author-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          border-top: 1px solid var(--border-subtle);
          padding-top: 20px;
        }
        .author-photo {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--accent-primary);
        }
        .author-name-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .author-name {
          font-size: 1.05rem;
          font-weight: 800;
          color: #fff;
        }
        .verified-buyer-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #10b981;
          background: rgba(16, 185, 129, 0.12);
          padding: 2px 8px;
          border-radius: 4px;
        }
        .author-sub {
          display: block;
          font-size: 0.8rem;
          color: #94a3b8;
          margin-top: 2px;
        }

        .carousel-nav-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          margin-top: 28px;
        }
        .carousel-arrow-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-subtle);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .carousel-arrow-btn:hover {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          transform: scale(1.08);
        }
        .carousel-dots-group {
          display: flex;
          gap: 8px;
        }
        .dot-pill {
          width: 10px;
          height: 10px;
          border-radius: 5px;
          background: rgba(255, 255, 255, 0.2);
          transition: all 0.3s;
        }
        .dot-pill.active {
          width: 28px;
          background: var(--accent-primary);
        }
      `}</style>
    </section>
  );
};
