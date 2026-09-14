import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ChevronRight } from 'lucide-react';
import { searchProducts } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const matched = useMemo(() => {
    return searchProducts(query);
  }, [query]);

  return (
    <div className="search-page-root">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb-nav">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span>Search Results</span>
        </div>

        <div className="search-page-header">
          <h1 className="search-title">
            Search Results for <span className="query-quote">"{query}"</span>
          </h1>
          <span className="search-count-label">
            Found <strong>{matched.length}</strong> matching drops
          </span>
        </div>

        {matched.length === 0 ? (
          <div className="search-empty-box">
            <div className="search-empty-icon">
              <Search size={54} color="#64748b" />
            </div>
            <h2>No drops found matching "{query}"</h2>
            <p>Check for typos or try searching for generic terms like "headphones", "earbuds", or "smartwatch".</p>
            <div className="quick-search-terms">
              <span>Popular searches:</span>
              <Link to="/search?q=earbuds" className="term-pill">Earbuds</Link>
              <Link to="/search?q=headphones" className="term-pill">Headphones</Link>
              <Link to="/search?q=smartwatch" className="term-pill">Smartwatch</Link>
              <Link to="/search?q=speakers" className="term-pill">Speakers</Link>
            </div>
          </div>
        ) : (
          <ProductGrid products={matched} />
        )}
      </div>

      <style>{`
        .search-page-root {
          min-height: 100vh;
          background: #08090d;
          padding: 36px 0 96px;
        }
        .search-page-header {
          margin-bottom: 36px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 20px;
        }
        .search-title {
          font-size: 2.2rem;
          font-weight: 900;
          color: #fff;
          margin-bottom: 8px;
        }
        .query-quote {
          color: var(--accent-primary);
        }
        .search-count-label {
          font-size: 0.95rem;
          color: #94a3b8;
        }
        .search-count-label strong {
          color: #fff;
        }
        .search-empty-box {
          text-align: center;
          padding: 80px 20px;
          background: #0f1118;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          max-width: 640px;
          margin: 40px auto;
        }
        .search-empty-icon {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.04);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }
        .search-empty-box h2 {
          font-size: 1.8rem;
          margin-bottom: 10px;
        }
        .search-empty-box p {
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 24px;
        }
        .quick-search-terms {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
          font-size: 0.85rem;
          color: #64748b;
        }
        .term-pill {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--border-subtle);
          padding: 4px 12px;
          border-radius: 9999px;
          color: #cbd5e1;
          font-weight: 600;
          transition: all 0.2s;
        }
        .term-pill:hover {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
        }
      `}</style>
    </div>
  );
};
