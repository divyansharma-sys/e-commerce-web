import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { Rating } from '../components/common/Rating';
import { Badge } from '../components/common/Badge';

export const WishlistPage = () => {
  const { wishlist, removeFromWishlist, moveToCart, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveAllToBag = () => {
    wishlist.forEach((product) => {
      addToCart(product);
    });
    clearWishlist();
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-empty-root">
        <div className="container text-center">
          <div className="empty-heart-circle">
            <Heart size={56} color="#64748b" />
          </div>
          <h2>Your Wishlist is Empty</h2>
          <p>Tap the heart icon on any product drop to save it here for later.</p>
          <Link to="/products" className="btn btn-primary">
            Explore All Drops &rarr;
          </Link>
        </div>

        <style>{`
          .wishlist-empty-root {
            min-height: 70vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #08090d;
            padding: 80px 20px;
          }
          .empty-heart-circle {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.04);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 24px;
          }
          .wishlist-empty-root h2 {
            font-size: 2rem;
            margin-bottom: 12px;
          }
          .wishlist-empty-root p {
            color: #94a3b8;
            max-width: 440px;
            margin: 0 auto 32px;
            line-height: 1.6;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="wishlist-page-root">
      <div className="container">
        {/* Header */}
        <div className="wishlist-header-bar">
          <div>
            <h1 className="wishlist-title">My Wishlist</h1>
            <span className="wishlist-sub">{wishlist.length} drops saved</span>
          </div>

          <div className="wishlist-header-actions">
            <button onClick={clearWishlist} className="btn btn-secondary btn-sm-action">
              Clear All
            </button>
            <button onClick={handleMoveAllToBag} className="btn btn-primary btn-sm-action">
              <ShoppingBag size={16} /> Move All to Bag
            </button>
          </div>
        </div>

        {/* Wishlist Grid */}
        <div className="product-grid">
          {wishlist.map((product) => (
            <div key={product.id} className="wishlist-card-item">
              <Link to={`/product/${product.id}`} className="wishlist-img-box">
                <img src={product.image} alt={product.name} className="wishlist-thumb" />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    removeFromWishlist(product.id);
                  }}
                  className="wishlist-remove-btn"
                  title="Remove from wishlist"
                >
                  <Trash2 size={16} />
                </button>
                {product.badge && (
                  <div className="wishlist-badge-pos">
                    <Badge text={product.badge} />
                  </div>
                )}
              </Link>

              <div className="wishlist-item-body">
                <span className="wishlist-cat-tag">{product.category.toUpperCase()}</span>
                <Link to={`/product/${product.id}`} className="wishlist-item-title">
                  {product.name}
                </Link>

                <div className="wishlist-item-pricing">
                  <PriceDisplay
                    price={product.price}
                    originalPrice={product.originalPrice}
                    discount={product.discount}
                    size="sm"
                  />
                </div>

                <button
                  onClick={() => moveToCart(product)}
                  className="btn btn-primary btn-move-cart"
                >
                  <ShoppingBag size={16} /> Move to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .wishlist-page-root {
          min-height: 100vh;
          background: #08090d;
          padding: 48px 0 96px;
        }
        .wishlist-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 36px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 20px;
        }
        .wishlist-title {
          font-size: 2.2rem;
          font-weight: 900;
          color: #fff;
        }
        .wishlist-sub {
          font-size: 0.9rem;
          color: #94a3b8;
        }
        .wishlist-header-actions {
          display: flex;
          gap: 12px;
        }
        .btn-sm-action {
          padding: 10px 18px;
          font-size: 0.88rem;
        }

        .wishlist-card-item {
          background: #11141e;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.2s, border-color 0.2s;
        }
        .wishlist-card-item:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 30, 39, 0.4);
        }
        .wishlist-img-box {
          position: relative;
          aspect-ratio: 1 / 1;
          background: radial-gradient(circle at center, #191c28 0%, #0d0e15 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .wishlist-thumb {
          max-width: 85%;
          max-height: 85%;
          object-fit: contain;
          transition: transform 0.3s;
        }
        .wishlist-card-item:hover .wishlist-thumb {
          transform: scale(1.08);
        }
        .wishlist-remove-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(15, 17, 24, 0.8);
          backdrop-filter: blur(8px);
          color: #94a3b8;
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .wishlist-remove-btn:hover {
          background: #ef4444;
          color: #fff;
          border-color: #ef4444;
        }
        .wishlist-badge-pos {
          position: absolute;
          top: 12px;
          left: 12px;
        }

        .wishlist-item-body {
          padding: 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .wishlist-cat-tag {
          font-size: 0.7rem;
          font-weight: 700;
          color: #94a3b8;
          margin-bottom: 4px;
        }
        .wishlist-item-title {
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 8px;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .wishlist-item-title:hover {
          color: var(--accent-primary);
        }
        .wishlist-item-pricing {
          margin-bottom: 14px;
        }
        .btn-move-cart {
          margin-top: auto;
          width: 100%;
          padding: 10px;
          font-size: 0.88rem;
        }
      `}</style>
    </div>
  );
};
