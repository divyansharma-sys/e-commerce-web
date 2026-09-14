import React from 'react';
import { Star, RotateCcw } from 'lucide-react';
import { categories } from '../../data/categories';
import { formatPrice } from '../../utils/formatters';

export const FilterSidebar = ({
  filters,
  setFilters,
  resetFilters,
  activeCategory = 'all'
}) => {
  const ratings = [4, 3, 2];

  const handlePriceChange = (e) => {
    setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }));
  };

  const handleCategoryChange = (slug) => {
    setFilters((prev) => ({ ...prev, category: slug }));
  };

  const handleRatingChange = (rating) => {
    setFilters((prev) => ({
      ...prev,
      minRating: prev.minRating === rating ? 0 : rating
    }));
  };

  const handleDiscountChange = (discount) => {
    setFilters((prev) => ({
      ...prev,
      minDiscount: prev.minDiscount === discount ? 0 : discount
    }));
  };

  const handleAvailabilityToggle = () => {
    setFilters((prev) => ({
      ...prev,
      inStockOnly: !prev.inStockOnly
    }));
  };

  return (
    <aside className="filter-sidebar-root">
      {/* Header with Reset */}
      <div className="filter-header-bar">
        <h3 className="filter-main-title">Filter Drops</h3>
        <button onClick={resetFilters} className="filter-reset-btn">
          <RotateCcw size={13} /> Reset All
        </button>
      </div>

      {/* 1. Category Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Categories</h4>
        <div className="filter-options-list">
          <label className="filter-checkbox-label">
            <input
              type="radio"
              name="cat-radio"
              checked={filters.category === 'all'}
              onChange={() => handleCategoryChange('all')}
            />
            <span className="radio-custom"></span>
            <span className="filter-label-text">All Gear</span>
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="filter-checkbox-label">
              <input
                type="radio"
                name="cat-radio"
                checked={filters.category === cat.slug}
                onChange={() => handleCategoryChange(cat.slug)}
              />
              <span className="radio-custom"></span>
              <span className="filter-label-text">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 2. Price Range Slider */}
      <div className="filter-group">
        <div className="filter-price-header">
          <h4 className="filter-group-title">Max Price</h4>
          <span className="filter-price-val">{formatPrice(filters.maxPrice)}</span>
        </div>
        <input
          type="range"
          min="500"
          max="15000"
          step="250"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          className="price-range-slider"
        />
        <div className="slider-limits">
          <span>₹500</span>
          <span>₹15,000</span>
        </div>
      </div>

      {/* 3. Customer Rating Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Minimum Rating</h4>
        <div className="filter-rating-options">
          {ratings.map((r) => (
            <button
              key={r}
              onClick={() => handleRatingChange(r)}
              className={`rating-filter-pill ${filters.minRating === r ? 'active' : ''}`}
            >
              <span>{r}★ & above</span>
              <div className="stars-mini">
                {[...Array(r)].map((_, i) => (
                  <Star key={i} size={11} fill="#f59e0b" color="#f59e0b" />
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Minimum Discount Filter */}
      <div className="filter-group">
        <h4 className="filter-group-title">Discount Offer</h4>
        <div className="discount-tags-row">
          {[50, 60, 65].map((d) => (
            <button
              key={d}
              onClick={() => handleDiscountChange(d)}
              className={`discount-tag-btn ${filters.minDiscount === d ? 'active' : ''}`}
            >
              {d}% or more
            </button>
          ))}
        </div>
      </div>

      {/* 5. In-Stock Availability */}
      <div className="filter-group">
        <label className="availability-switch">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={handleAvailabilityToggle}
          />
          <span className="switch-toggle-slider"></span>
          <span className="switch-label-txt">In Stock Only</span>
        </label>
      </div>

      <style>{`
        .filter-sidebar-root {
          background: #0f1118;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 24px;
          height: fit-content;
        }
        .filter-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--border-subtle);
          margin-bottom: 20px;
        }
        .filter-main-title {
          font-size: 1.15rem;
          color: #fff;
        }
        .filter-reset-btn {
          background: none;
          color: var(--accent-primary);
          font-size: 0.8rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.2s;
        }
        .filter-reset-btn:hover {
          color: var(--accent-hover);
        }

        .filter-group {
          margin-bottom: 24px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-subtle);
        }
        .filter-group:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }
        .filter-group-title {
          font-size: 0.85rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #cbd5e1;
          margin-bottom: 12px;
        }

        .filter-options-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .filter-checkbox-label {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          font-size: 0.88rem;
          color: #94a3b8;
          transition: color 0.2s;
        }
        .filter-checkbox-label:hover {
          color: #fff;
        }
        .filter-checkbox-label input {
          display: none;
        }
        .radio-custom {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid #475569;
          position: relative;
          transition: all 0.2s;
        }
        .filter-checkbox-label input:checked + .radio-custom {
          border-color: var(--accent-primary);
        }
        .filter-checkbox-label input:checked + .radio-custom::after {
          content: '';
          position: absolute;
          inset: 3px;
          border-radius: 50%;
          background: var(--accent-primary);
        }
        .filter-checkbox-label input:checked ~ .filter-label-text {
          color: #fff;
          font-weight: 700;
        }

        .filter-price-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .filter-price-val {
          font-weight: 800;
          color: var(--accent-primary);
          font-size: 1rem;
        }
        .price-range-slider {
          width: 100%;
          accent-color: var(--accent-primary);
          height: 6px;
          background: #232736;
          border-radius: 3px;
          cursor: pointer;
        }
        .slider-limits {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: #64748b;
          margin-top: 6px;
        }

        .filter-rating-options {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .rating-filter-pill {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          color: #94a3b8;
          font-size: 0.85rem;
          transition: all 0.2s;
        }
        .rating-filter-pill:hover, .rating-filter-pill.active {
          background: rgba(255, 30, 39, 0.1);
          border-color: var(--accent-primary);
          color: #fff;
        }
        .stars-mini {
          display: flex;
          gap: 2px;
        }

        .discount-tags-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .discount-tag-btn {
          padding: 6px 12px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          color: #94a3b8;
          font-size: 0.78rem;
          font-weight: 700;
          transition: all 0.2s;
        }
        .discount-tag-btn:hover, .discount-tag-btn.active {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: #fff;
        }

        .availability-switch {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }
        .availability-switch input {
          display: none;
        }
        .switch-toggle-slider {
          position: relative;
          width: 38px;
          height: 20px;
          background: #334155;
          border-radius: 20px;
          transition: background 0.2s;
        }
        .switch-toggle-slider::after {
          content: '';
          position: absolute;
          top: 2px;
          left: 2px;
          width: 16px;
          height: 16px;
          background: #fff;
          border-radius: 50%;
          transition: transform 0.2s;
        }
        .availability-switch input:checked + .switch-toggle-slider {
          background: var(--accent-primary);
        }
        .availability-switch input:checked + .switch-toggle-slider::after {
          transform: translateX(18px);
        }
        .switch-label-txt {
          font-size: 0.9rem;
          font-weight: 600;
          color: #cbd5e1;
        }
      `}</style>
    </aside>
  );
};
