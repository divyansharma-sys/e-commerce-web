import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/categories';

export const CategorySection = () => {
  return (
    <section id="categories" className="section category-section-root">
      <div className="container">
        <div className="section-title-wrap">
          <div>
            <span className="section-tag">EXPLORE AUDIO ARSENAL</span>
            <h2 className="section-heading">Shop By Category</h2>
            <p className="section-subtitle">
              From pocket-sized noise cancelling earbuds to earthquake-grade party towers.
            </p>
          </div>
          <Link to="/products" className="section-view-all">
            View All ({categories.length} Categories) <ArrowRight size={16} />
          </Link>
        </div>

        {/* Categories Grid (Desktop) & Horizontal Snap (Mobile) */}
        <div className="categories-layout-container">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products/${cat.slug}`}
              className="category-card-item"
            >
              <div className="category-img-wrapper">
                <img src={cat.image} alt={cat.name} loading="lazy" className="category-img" />
                <div className="category-card-overlay"></div>
              </div>
              <div className="category-card-details">
                <span className="cat-count-pill">{cat.count} DROPS</span>
                <h3 className="cat-card-title">{cat.name}</h3>
                <span className="cat-explore-link">
                  Explore Drops <ArrowRight size={14} className="arrow-hover" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .category-section-root {
          background: #090a10;
        }
        .categories-layout-container {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        @media (min-width: 640px) {
          .categories-layout-container {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }
        @media (min-width: 1024px) {
          .categories-layout-container {
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
          }
        }
        /* Mobile Horizontal Scroll Support */
        @media (max-width: 540px) {
          .categories-layout-container {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 14px;
            padding-bottom: 12px;
            -webkit-overflow-scrolling: touch;
          }
          .category-card-item {
            flex: 0 0 240px;
            scroll-snap-align: start;
          }
        }

        .category-card-item {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: #12141f;
          border: 1px solid var(--border-subtle);
          display: flex;
          flex-direction: column;
          aspect-ratio: 4 / 3;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s, box-shadow 0.3s;
        }
        .category-card-item:hover {
          transform: translateY(-6px);
          border-color: rgba(255, 30, 39, 0.5);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.7), 0 0 20px rgba(255, 30, 39, 0.2);
        }
        .category-img-wrapper {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        .category-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .category-card-item:hover .category-img {
          transform: scale(1.08);
        }
        .category-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(9, 10, 16, 0.95) 15%, rgba(9, 10, 16, 0.4) 60%, transparent 100%);
        }
        .category-card-details {
          position: relative;
          z-index: 2;
          margin-top: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .cat-count-pill {
          font-size: 0.68rem;
          font-weight: 800;
          color: var(--accent-primary);
          letter-spacing: 0.08em;
        }
        .cat-card-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #fff;
          line-height: 1.2;
        }
        .cat-explore-link {
          font-size: 0.8rem;
          font-weight: 700;
          color: #cbd5e1;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 4px;
        }
        .arrow-hover {
          transition: transform 0.2s;
        }
        .category-card-item:hover .arrow-hover {
          transform: translateX(4px);
          color: var(--accent-primary);
        }
      `}</style>
    </section>
  );
};
