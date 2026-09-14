import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, ArrowUpDown, ChevronRight } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { ProductGrid } from '../components/product/ProductGrid';
import { FilterSidebar } from '../components/catalog/FilterSidebar';
import { MobileFilterDrawer } from '../components/catalog/MobileFilterDrawer';

export const ProductsPage = () => {
  const { category: categoryParam } = useParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(12);
  const [sortBy, setSortBy] = useState('featured');

  // Filter State
  const [filters, setFilters] = useState({
    category: categoryParam || 'all',
    maxPrice: 15000,
    minRating: 0,
    minDiscount: 0,
    inStockOnly: false
  });

  // Sync category param from URL
  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({ ...prev, category: categoryParam }));
    } else {
      setFilters((prev) => ({ ...prev, category: 'all' }));
    }
    window.scrollTo(0, 0);
  }, [categoryParam]);

  const resetFilters = () => {
    setFilters({
      category: categoryParam || 'all',
      maxPrice: 15000,
      minRating: 0,
      minDiscount: 0,
      inStockOnly: false
    });
  };

  // Find active category info
  const currentCategoryInfo = useMemo(() => {
    if (!filters.category || filters.category === 'all') {
      return {
        name: 'All Audio & Smart Gear',
        tagline: 'Explore the complete AURA flagship catalog engineered for relentless bass.'
      };
    }
    const cat = categories.find((c) => c.slug === filters.category);
    return cat
      ? { name: cat.name, tagline: cat.tagline }
      : { name: 'Catalog', tagline: 'Browse audio gear' };
  }, [filters.category]);

  // Filtered & Sorted List
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (filters.category !== 'all' && p.category !== filters.category) {
        return false;
      }
      // Price filter
      if (p.price > filters.maxPrice) {
        return false;
      }
      // Rating filter
      if (filters.minRating > 0 && p.rating < filters.minRating) {
        return false;
      }
      // Discount filter
      if (filters.minDiscount > 0 && p.discount < filters.minDiscount) {
        return false;
      }
      // Stock filter
      if (filters.inStockOnly && p.stock <= 0) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      case 'discount':
        return list.sort((a, b) => b.discount - a.discount);
      case 'featured':
      default:
        return list.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
    }
  }, [filteredProducts, sortBy]);

  const displayedProducts = sortedProducts.slice(0, visibleCount);

  return (
    <div className="products-page-root">
      {/* Category Hero / Breadcrumb Bar */}
      <div className="catalog-header-bar">
        <div className="container">
          <div className="breadcrumb-nav">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/products">Catalog</Link>
            {filters.category !== 'all' && (
              <>
                <ChevronRight size={14} />
                <span className="current-crumb">{currentCategoryInfo.name}</span>
              </>
            )}
          </div>

          <h1 className="catalog-main-heading">{currentCategoryInfo.name}</h1>
          <p className="catalog-tagline">{currentCategoryInfo.tagline}</p>
        </div>
      </div>

      {/* Main Catalog Layout */}
      <div className="container catalog-body-container">
        {/* Controls Toolbar: Count, Mobile Filter Trigger, Sort */}
        <div className="catalog-toolbar">
          <div className="toolbar-left">
            <span className="results-count">
              Showing <strong>{displayedProducts.length}</strong> of <strong>{sortedProducts.length}</strong> Products
            </span>
          </div>

          <div className="toolbar-right">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="btn btn-secondary btn-mobile-filter-trigger"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>

            {/* Sorting Dropdown */}
            <div className="sort-dropdown-box">
              <span className="sort-label">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="featured">Featured Drops</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="discount">Biggest Savings</option>
              </select>
            </div>
          </div>
        </div>

        {/* Catalog Grid + Desktop Sidebar */}
        <div className="catalog-layout-grid">
          {/* Desktop Filter Sidebar */}
          <div className="catalog-desktop-sidebar">
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              resetFilters={resetFilters}
              activeCategory={filters.category}
            />
          </div>

          {/* Product Cards Grid Area */}
          <div className="catalog-products-area">
            {sortedProducts.length === 0 ? (
              <div className="no-products-box">
                <h3>No drops match your current filters</h3>
                <p>Try resetting the price slider or rating filter to discover gear.</p>
                <button onClick={resetFilters} className="btn btn-primary">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <ProductGrid products={displayedProducts} />

                {/* Load More Button */}
                {visibleCount < sortedProducts.length && (
                  <div className="load-more-wrap">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + 12)}
                      className="btn btn-secondary btn-load-more"
                    >
                      Load More Drops ({sortedProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <MobileFilterDrawer
        isOpen={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
        filters={filters}
        setFilters={setFilters}
        resetFilters={resetFilters}
        resultCount={sortedProducts.length}
      />

      <style>{`
        .products-page-root {
          min-height: 100vh;
          background: #08090d;
          padding-bottom: 80px;
        }
        .catalog-header-bar {
          background: radial-gradient(circle at 70% 30%, rgba(255, 30, 39, 0.12) 0%, #0e111a 70%);
          border-bottom: 1px solid var(--border-subtle);
          padding: 36px 0 32px;
        }
        .breadcrumb-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          color: #94a3b8;
          margin-bottom: 12px;
        }
        .breadcrumb-nav a {
          color: #94a3b8;
          transition: color 0.2s;
        }
        .breadcrumb-nav a:hover {
          color: #fff;
        }
        .current-crumb {
          color: var(--accent-primary);
          font-weight: 700;
        }
        .catalog-main-heading {
          font-size: 2.2rem;
          font-weight: 900;
          color: #fff;
          margin-bottom: 6px;
        }
        @media (min-width: 768px) {
          .catalog-main-heading {
            font-size: 3rem;
          }
        }
        .catalog-tagline {
          font-size: 1rem;
          color: #94a3b8;
        }

        .catalog-body-container {
          padding-top: 32px;
        }
        .catalog-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 28px;
          background: #11141e;
          border: 1px solid var(--border-subtle);
          padding: 14px 20px;
          border-radius: var(--radius-lg);
        }
        .results-count {
          font-size: 0.9rem;
          color: #94a3b8;
        }
        .results-count strong {
          color: #fff;
        }
        .toolbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .btn-mobile-filter-trigger {
          display: none;
          padding: 8px 16px;
          font-size: 0.85rem;
        }
        @media (max-width: 960px) {
          .btn-mobile-filter-trigger {
            display: inline-flex;
          }
        }
        .sort-dropdown-box {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .sort-label {
          font-size: 0.85rem;
          color: #94a3b8;
          font-weight: 600;
        }
        @media (max-width: 480px) {
          .sort-label {
            display: none;
          }
        }
        .sort-select {
          background: #181b28;
          border: 1px solid var(--border-subtle);
          color: #fff;
          font-size: 0.88rem;
          padding: 8px 14px;
          border-radius: var(--radius-md);
          font-weight: 600;
          cursor: pointer;
        }

        .catalog-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        @media (min-width: 960px) {
          .catalog-layout-grid {
            grid-template-columns: 280px 1fr;
          }
        }
        .catalog-desktop-sidebar {
          display: none;
        }
        @media (min-width: 960px) {
          .catalog-desktop-sidebar {
            display: block;
          }
        }
        .catalog-products-area {
          min-height: 400px;
        }
        .no-products-box {
          text-align: center;
          padding: 80px 20px;
          background: #11141e;
          border-radius: var(--radius-xl);
          border: 1px solid var(--border-subtle);
        }
        .no-products-box h3 {
          font-size: 1.4rem;
          margin-bottom: 8px;
        }
        .no-products-box p {
          color: #94a3b8;
          margin-bottom: 24px;
        }
        .load-more-wrap {
          display: flex;
          justify-content: center;
          margin-top: 48px;
        }
        .btn-load-more {
          padding: 14px 32px;
          font-size: 0.95rem;
        }
      `}</style>
    </div>
  );
};
