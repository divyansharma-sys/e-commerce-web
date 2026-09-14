import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Box, ShieldCheck, Zap } from 'lucide-react';
import { Product3DViewer } from '../product/Product3DViewer';
import { getTrendingProducts } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { formatPrice } from '../../utils/formatters';

export const TrendingSection = () => {
  const trendingList = getTrendingProducts().slice(0, 4);
  const [selected3DColor, setSelected3DColor] = useState('#ff1e27');

  const colorOptions = [
    { name: 'Crimson Red', hex: '#ff1e27' },
    { name: 'Cyber Neon Cyan', hex: '#00f0ff' },
    { name: 'Pure Gold', hex: '#eab308' },
    { name: 'Stealth Onyx', hex: '#64748b' }
  ];

  return (
    <section className="section trending-section-root">
      <div className="container">
        {/* 3D Interactive Spotlight Banner */}
        <div className="spotlight-3d-banner">
          <div className="spotlight-3d-left">
            <span className="spotlight-tag">
              <Sparkles size={14} color="#00f0ff" /> INTERACTIVE 3D LAB
            </span>
            <h2 className="spotlight-title">
              Experience Sound in <span className="text-cyan">Full 360°</span>
            </h2>
            <p className="spotlight-desc">
              Inspect our flagship acoustic engineering in real-time. Drag to rotate 360 degrees, zoom in on the titanium bionic drivers, and customize live finish accents.
            </p>

            <div className="spotlight-color-picker">
              <span className="picker-label">CUSTOMIZE ACCENT FINISH:</span>
              <div className="picker-swatches">
                {colorOptions.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelected3DColor(c.hex)}
                    className={`picker-btn ${selected3DColor === c.hex ? 'active' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            <div className="spotlight-specs-grid">
              <div className="spotlight-stat">
                <strong>40mm</strong>
                <span>Bionic Neodymium</span>
              </div>
              <div className="spotlight-stat">
                <strong>35dB</strong>
                <span>Hybrid ANC</span>
              </div>
              <div className="spotlight-stat">
                <strong>70H</strong>
                <span>Playback Power</span>
              </div>
            </div>

            <div className="spotlight-actions">
              <Link to="/product/aura-bass-450-wireless" className="btn btn-primary">
                Inspect Aura Bass 450 <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className="spotlight-3d-right">
            <Product3DViewer
              modelType="headphones-studio"
              accentColor={selected3DColor}
              productName="Aura Bass 450 Studio ANC"
            />
          </div>
        </div>

        {/* Trending Drops Product Cards */}
        <div className="trending-grid-header">
          <div>
            <span className="section-tag">VIRAL ON SOCIAL</span>
            <h3 className="section-heading">Trending Now Across India</h3>
          </div>
          <Link to="/products" className="section-view-all">
            Explore All Drops <ArrowRight size={16} />
          </Link>
        </div>

        <div className="product-grid">
          {trendingList.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <style>{`
        .trending-section-root {
          background: #0b0d14;
        }
        .spotlight-3d-banner {
          background: radial-gradient(circle at 80% 50%, rgba(0, 240, 255, 0.08) 0%, rgba(18, 21, 32, 0.9) 70%);
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: var(--radius-xl);
          padding: 40px;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: center;
          margin-bottom: 72px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 240, 255, 0.1);
        }
        @media (min-width: 960px) {
          .spotlight-3d-banner {
            grid-template-columns: 1.1fr 1fr;
            padding: 48px;
          }
        }
        .spotlight-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #00f0ff;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          background: rgba(0, 240, 255, 0.1);
          border: 1px solid rgba(0, 240, 255, 0.3);
          padding: 4px 12px;
          border-radius: 9999px;
          margin-bottom: 14px;
        }
        .spotlight-title {
          font-size: 2.4rem;
          font-weight: 900;
          line-height: 1.15;
          margin-bottom: 14px;
        }
        @media (min-width: 768px) {
          .spotlight-title {
            font-size: 3rem;
          }
        }
        .text-cyan {
          color: #00f0ff;
          text-shadow: 0 0 20px rgba(0, 240, 255, 0.5);
        }
        .spotlight-desc {
          font-size: 1rem;
          line-height: 1.6;
          color: #94a3b8;
          margin-bottom: 24px;
        }
        .spotlight-color-picker {
          margin-bottom: 24px;
        }
        .picker-label {
          display: block;
          font-size: 0.72rem;
          font-weight: 800;
          color: #cbd5e1;
          letter-spacing: 0.08em;
          margin-bottom: 8px;
        }
        .picker-swatches {
          display: flex;
          gap: 10px;
        }
        .picker-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 2px solid transparent;
          transition: transform 0.2s, border-color 0.2s;
        }
        .picker-btn:hover {
          transform: scale(1.2);
        }
        .picker-btn.active {
          transform: scale(1.25);
          border-color: #fff;
          box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
        }
        .spotlight-specs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 32px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
        }
        .spotlight-stat strong {
          display: block;
          font-family: 'Outfit', sans-serif;
          font-size: 1.4rem;
          color: #fff;
        }
        .spotlight-stat span {
          font-size: 0.72rem;
          color: #94a3b8;
          font-weight: 600;
        }
        .spotlight-3d-right {
          height: 420px;
          width: 100%;
        }

        .trending-grid-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 36px;
        }
      `}</style>
    </section>
  );
};
