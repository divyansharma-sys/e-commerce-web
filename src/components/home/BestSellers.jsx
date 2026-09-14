import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { getBestSellers } from '../../data/products';
import { ProductCard } from '../product/ProductCard';

export const BestSellers = () => {
  const [activeTab, setActiveTab] = useState('all');
  const allBestsellers = getBestSellers();

  const filtered = activeTab === 'all'
    ? allBestsellers
    : allBestsellers.filter(p => p.category === activeTab);

  const tabs = [
    { id: 'all', label: 'All Bestsellers' },
    { id: 'earbuds', label: 'TWS Earbuds' },
    { id: 'headphones', label: 'Headphones' },
    { id: 'smartwatches', label: 'Smartwatches' },
    { id: 'speakers', label: 'Speakers' },
    { id: 'accessories', label: 'Accessories' }
  ];

  return (
    <section className="section bestsellers-root">
      <div className="container">
        <div className="section-title-wrap">
          <div>
            <span className="section-tag">CROWD FAVORITES</span>
            <h2 className="section-heading">India's #1 Bestsellers</h2>
            <p className="section-subtitle">
              Over 20 Lakhs bassheads can't be wrong. Explore our most-purchased electronics drops.
            </p>
          </div>
          <Link to="/products" className="section-view-all">
            View All Catalog <ArrowRight size={16} />
          </Link>
        </div>

        {/* Filter Category Pills */}
        <div className="bestseller-tabs-row horizontal-scroll-container">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`bestseller-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.id === 'all' && <Flame size={15} />}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="product-grid">
          {filtered.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <style>{`
        .bestsellers-root {
          background: #090a10;
        }
        .bestseller-tabs-row {
          display: flex;
          gap: 10px;
          margin-bottom: 32px;
          padding-bottom: 4px;
        }
        .bestseller-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          color: #cbd5e1;
          font-size: 0.88rem;
          font-weight: 700;
          white-space: nowrap;
          transition: all 0.2s;
        }
        .bestseller-tab-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }
        .bestseller-tab-btn.active {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
          box-shadow: 0 0 16px var(--accent-glow);
        }
      `}</style>
    </section>
  );
};
