import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, ArrowRight } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="not-found-root">
      <div className="container text-center">
        <span className="error-404-glitch">404</span>
        <h1 className="error-title">Frequency Disconnected</h1>
        <p className="error-sub">
          The audio drop or URL you are looking for has been unplugged or moved to another wave channel.
        </p>

        <div className="error-actions-group">
          <Link to="/" className="btn btn-primary">
            <Home size={18} /> Return Home
          </Link>
          <Link to="/products" className="btn btn-secondary">
            Explore All Drops <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      <style>{`
        .not-found-root {
          min-height: 75vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(circle at center, #141724 0%, #08090d 80%);
          padding: 80px 20px;
        }
        .error-404-glitch {
          font-family: 'Outfit', sans-serif;
          font-size: 8rem;
          font-weight: 900;
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 2px var(--accent-primary);
          text-shadow: 0 0 40px rgba(255, 30, 39, 0.5);
          display: block;
          margin-bottom: 12px;
        }
        @media (min-width: 768px) {
          .error-404-glitch {
            font-size: 11rem;
          }
        }
        .error-title {
          font-size: 2.2rem;
          font-weight: 900;
          color: #fff;
          margin-bottom: 12px;
        }
        .error-sub {
          color: #94a3b8;
          font-size: 1rem;
          max-width: 480px;
          margin: 0 auto 36px;
          line-height: 1.6;
        }
        .error-actions-group {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
      `}</style>
    </div>
  );
};
