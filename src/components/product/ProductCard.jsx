import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Box } from 'lucide-react';
import { PriceDisplay } from '../common/PriceDisplay';
import { Rating } from '../common/Rating';
import { Badge } from '../common/Badge';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  // Selected Color Variant
  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0] : null
  );

  const isLiked = isInWishlist(product.id);
  const displayImage = selectedColor?.image || product.image;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedColor, 1);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="product-card-root">
      <Link to={`/product/${product.id}`} className="product-card-link">
        {/* Top Badges Bar */}
        <div className="card-top-bar">
          <div className="card-badges-group">
            {product.badge && <Badge text={product.badge} />}
            {product.has3D && (
              <span className="badge-3d-tag" title="Interactive 3D Available">
                <Box size={12} /> 3D
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleToggleWishlist}
            className={`card-wishlist-btn ${isLiked ? 'is-liked' : ''}`}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={isLiked ? '#ff1e27' : 'none'} color={isLiked ? '#ff1e27' : '#fff'} />
          </button>
        </div>

        {/* Product Image Container with Hover Scale */}
        <div className="card-image-box">
          <img
            src={displayImage}
            alt={product.name}
            loading="lazy"
            className="product-card-img"
          />
        </div>

        {/* Product Body Information */}
        <div className="card-body">
          {/* Category & Rating */}
          <div className="card-meta-line">
            <span className="card-cat-label">{product.category.toUpperCase()}</span>
            <Rating rating={product.rating} reviewCount={product.reviews} size={12} />
          </div>

          {/* Title */}
          <h3 className="card-title" title={product.name}>
            {product.name}
          </h3>

          {/* Price & Savings */}
          <div className="card-price-row">
            <PriceDisplay
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              size="sm"
            />
          </div>

          {/* Color Swatches */}
          {product.colors && product.colors.length > 1 && (
            <div className="card-color-swatches" onClick={(e) => e.preventDefault()}>
              {product.colors.slice(0, 4).map((color, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedColor(color);
                  }}
                  className={`swatch-circle ${selectedColor?.name === color.name ? 'selected' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="swatch-more-tag">+{product.colors.length - 4}</span>
              )}
            </div>
          )}

          {/* Add to Bag Action Button */}
          <button onClick={handleAddToCart} className="btn btn-card-add">
            <ShoppingBag size={16} /> Add To Bag
          </button>
        </div>
      </Link>

      <style>{`
        .product-card-root {
          background: #11141e;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s, box-shadow 0.25s;
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .product-card-root:hover {
          transform: translateY(-6px);
          border-color: rgba(255, 30, 39, 0.4);
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.6), 0 0 20px rgba(255, 30, 39, 0.15);
        }
        .product-card-link {
          display: flex;
          flex-direction: column;
          height: 100%;
          color: inherit;
        }
        .card-top-bar {
          position: absolute;
          top: 12px;
          left: 12px;
          right: 12px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          z-index: 5;
        }
        .card-badges-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          align-items: flex-start;
        }
        .badge-3d-tag {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(0, 240, 255, 0.15);
          color: #00f0ff;
          border: 1px solid rgba(0, 240, 255, 0.4);
          padding: 2px 8px;
          border-radius: 9999px;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.05em;
        }
        .card-wishlist-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(15, 17, 24, 0.7);
          backdrop-filter: blur(8px);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .card-wishlist-btn:hover {
          background: rgba(255, 30, 39, 0.2);
          border-color: var(--accent-primary);
          transform: scale(1.1);
        }
        .card-wishlist-btn.is-liked {
          background: rgba(255, 30, 39, 0.15);
          border-color: var(--accent-primary);
        }

        .card-image-box {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          background: radial-gradient(circle at center, #191c28 0%, #0d0e15 100%);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .product-card-img {
          max-width: 85%;
          max-height: 85%;
          object-fit: contain;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .product-card-root:hover .product-card-img {
          transform: scale(1.08);
        }

        .card-body {
          padding: 16px;
          display: flex;
          flex-direction: column;
          flex: 1;
          background: #11141e;
        }
        .card-meta-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }
        .card-cat-label {
          font-size: 0.7rem;
          font-weight: 700;
          color: #94a3b8;
          letter-spacing: 0.06em;
        }
        .card-title {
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
        .card-price-row {
          margin-bottom: 12px;
        }
        .card-color-swatches {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 14px;
        }
        .swatch-circle {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          cursor: pointer;
          transition: transform 0.2s, border-color 0.2s;
        }
        .swatch-circle:hover {
          transform: scale(1.2);
        }
        .swatch-circle.selected {
          transform: scale(1.25);
          border: 2px solid #fff;
          box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
        }
        .swatch-more-tag {
          font-size: 0.7rem;
          color: #64748b;
          font-weight: 700;
        }
        .btn-card-add {
          margin-top: auto;
          width: 100%;
          padding: 10px 14px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          color: #fff;
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }
        .btn-card-add:hover {
          background: var(--accent-gradient);
          border-color: transparent;
          box-shadow: 0 4px 16px var(--accent-glow);
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};
