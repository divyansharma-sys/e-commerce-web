import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { searchProducts } from '../../data/products';
import { categories } from '../../data/categories';
import { formatPrice } from '../../utils/formatters';
import { loadStorage, saveStorage } from '../../utils/storage';

const RECENT_SEARCHES_KEY = 'aura_recent_searches';

export const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [matchedCategories, setMatchedCategories] = useState([]);
  const [recentSearches, setRecentSearches] = useState(() =>
    loadStorage(RECENT_SEARCHES_KEY, ['Headphones', 'Earbuds', 'Aura Pods 141', 'Smartwatch'])
  );
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setMatchedCategories([]);
      return;
    }

    const q = query.toLowerCase().trim();
    const foundProducts = searchProducts(q).slice(0, 6);
    const foundCats = categories.filter(
      (c) => c.name.toLowerCase().includes(q) || c.shortName.toLowerCase().includes(q)
    );

    setResults(foundProducts);
    setMatchedCategories(foundCats);
  }, [query]);

  const handleSearchSubmit = (searchTerm) => {
    const term = (searchTerm || query).trim();
    if (!term) return;

    // Save to recents
    const updated = [term, ...recentSearches.filter((s) => s.toLowerCase() !== term.toLowerCase())].slice(0, 6);
    setRecentSearches(updated);
    saveStorage(RECENT_SEARCHES_KEY, updated);

    onClose();
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const clearRecents = () => {
    setRecentSearches([]);
    saveStorage(RECENT_SEARCHES_KEY, []);
  };

  if (!isOpen) return null;

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Header */}
        <div className="search-input-box">
          <Search size={22} className="search-icon-input" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
            placeholder="Search headphones, earbuds, smartwatches, speakers..."
            className="search-main-input"
          />
          {query && (
            <button onClick={() => setQuery('')} className="search-clear-btn" aria-label="Clear query">
              <X size={18} />
            </button>
          )}
          <button onClick={onClose} className="search-close-btn" aria-label="Close search">
            ESC
          </button>
        </div>

        {/* Results / Recents Container */}
        <div className="search-body">
          {/* If empty query: Show Quick Suggestions & Recent Searches */}
          {!query && (
            <div className="search-default-view">
              {recentSearches.length > 0 && (
                <div className="search-section">
                  <div className="search-section-header">
                    <span className="search-section-title">
                      <Clock size={15} /> Recent Searches
                    </span>
                    <button onClick={clearRecents} className="search-text-btn">
                      Clear All
                    </button>
                  </div>
                  <div className="search-tags-wrap">
                    {recentSearches.map((term, i) => (
                      <button key={i} onClick={() => handleSearchSubmit(term)} className="search-pill-tag">
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="search-section">
                <span className="search-section-title">
                  <Sparkles size={15} /> Popular Categories
                </span>
                <div className="search-categories-grid">
                  {categories.slice(0, 6).map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onClose();
                        navigate(`/products/${cat.slug}`);
                      }}
                      className="search-cat-card"
                    >
                      <img src={cat.image} alt={cat.name} className="search-cat-img" />
                      <div className="search-cat-text">
                        <span className="search-cat-name">{cat.name}</span>
                        <span className="search-cat-count">{cat.count} Products</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* If query has matches */}
          {query && (
            <div className="search-results-view">
              {/* Matching Categories */}
              {matchedCategories.length > 0 && (
                <div className="search-match-section">
                  <span className="search-section-title">Categories</span>
                  <div className="search-match-cats">
                    {matchedCategories.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onClose();
                          navigate(`/products/${c.slug}`);
                        }}
                        className="search-pill-tag active"
                      >
                        {c.name} ({c.count})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Products */}
              {results.length > 0 ? (
                <div className="search-match-products">
                  <span className="search-section-title">Products ({results.length})</span>
                  <div className="search-product-list">
                    {results.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          onClose();
                          navigate(`/product/${product.id}`);
                        }}
                        className="search-product-item"
                      >
                        <img src={product.image} alt={product.name} className="search-prod-thumb" />
                        <div className="search-prod-info">
                          <h4 className="search-prod-title">{product.name}</h4>
                          <span className="search-prod-cat">{product.category.toUpperCase()}</span>
                        </div>
                        <div className="search-prod-price">
                          <span className="price-now">{formatPrice(product.price)}</span>
                          {product.originalPrice && (
                            <span className="price-was">{formatPrice(product.originalPrice)}</span>
                          )}
                        </div>
                        <ArrowRight size={16} className="search-prod-arrow" />
                      </div>
                    ))}
                  </div>

                  <button onClick={() => handleSearchSubmit()} className="search-view-all-btn">
                    View all results for "{query}" <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                /* No Results State */
                <div className="search-empty-state">
                  <div className="empty-icon-wrap">
                    <Search size={36} color="#64748b" />
                  </div>
                  <h3>No matching drops found for "{query}"</h3>
                  <p>Try searching for "headphones", "earbuds", "smartwatch" or "speaker"</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .search-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(5, 6, 9, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          justify-content: center;
          padding: 60px 16px 20px;
        }
        .search-modal-content {
          width: 100%;
          max-width: 720px;
          background: #11141e;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-xl);
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(255, 30, 39, 0.15);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          max-height: 80vh;
        }
        .search-input-box {
          display: flex;
          align-items: center;
          padding: 16px 24px;
          border-bottom: 1px solid var(--border-subtle);
          background: #151824;
          gap: 12px;
        }
        .search-icon-input {
          color: var(--accent-primary);
          flex-shrink: 0;
        }
        .search-main-input {
          flex: 1;
          background: none;
          color: #fff;
          font-size: 1.15rem;
          font-weight: 600;
        }
        .search-main-input::placeholder {
          color: #64748b;
          font-size: 1rem;
        }
        .search-clear-btn {
          background: rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          border-radius: 50%;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .search-close-btn {
          background: rgba(255, 255, 255, 0.06);
          color: #94a3b8;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          border: 1px solid var(--border-subtle);
        }
        .search-body {
          padding: 24px;
          overflow-y: auto;
          flex: 1;
        }
        .search-section {
          margin-bottom: 24px;
        }
        .search-section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .search-section-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #94a3b8;
        }
        .search-text-btn {
          background: none;
          color: var(--accent-primary);
          font-size: 0.8rem;
          font-weight: 600;
        }
        .search-tags-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .search-pill-tag {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-subtle);
          color: #f1f5f9;
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.2s;
        }
        .search-pill-tag:hover, .search-pill-tag.active {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
        }
        .search-categories-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-top: 12px;
        }
        @media (min-width: 600px) {
          .search-categories-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .search-cat-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          padding: 10px;
          border-radius: var(--radius-md);
          text-align: left;
          transition: all 0.2s;
        }
        .search-cat-card:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--border-medium);
        }
        .search-cat-img {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          object-fit: cover;
        }
        .search-cat-name {
          display: block;
          color: #fff;
          font-weight: 600;
          font-size: 0.85rem;
        }
        .search-cat-count {
          font-size: 0.75rem;
          color: #64748b;
        }
        .search-product-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 12px;
        }
        .search-product-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 0.2s;
        }
        .search-product-item:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: var(--accent-primary);
          transform: translateX(4px);
        }
        .search-prod-thumb {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          object-fit: cover;
        }
        .search-prod-info {
          flex: 1;
        }
        .search-prod-title {
          font-size: 0.95rem;
          color: #fff;
          font-weight: 600;
        }
        .search-prod-cat {
          font-size: 0.7rem;
          color: #94a3b8;
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .search-prod-price {
          text-align: right;
        }
        .search-prod-price .price-now {
          font-weight: 800;
          color: #fff;
          font-size: 1rem;
          display: block;
        }
        .search-prod-price .price-was {
          font-size: 0.75rem;
          color: #64748b;
          text-decoration: line-through;
        }
        .search-prod-arrow {
          color: #64748b;
        }
        .search-view-all-btn {
          width: 100%;
          margin-top: 16px;
          padding: 12px;
          background: rgba(255, 30, 39, 0.1);
          border: 1px solid rgba(255, 30, 39, 0.3);
          color: var(--accent-primary);
          border-radius: var(--radius-md);
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }
        .search-view-all-btn:hover {
          background: var(--accent-primary);
          color: #fff;
        }
        .search-empty-state {
          padding: 40px 20px;
          text-align: center;
        }
        .empty-icon-wrap {
          margin-bottom: 12px;
        }
        .search-empty-state h3 {
          font-size: 1.2rem;
          margin-bottom: 6px;
        }
      `}</style>
    </div>
  );
};
