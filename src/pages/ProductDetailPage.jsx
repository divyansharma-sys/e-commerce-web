import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Zap,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  ChevronRight,
  ChevronDown,
  Box,
  Video,
  Image as ImageIcon,
  MapPin,
  Star
} from 'lucide-react';
import { products } from '../data/products';
import { Product3DViewer } from '../components/product/Product3DViewer';
import { ProductVideo } from '../components/product/ProductVideo';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { Rating } from '../components/common/Rating';
import { Badge } from '../components/common/Badge';
import { ProductCard } from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, getEstimatedDelivery } from '../utils/formatters';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();

  const product = products.find((p) => p.id === id) || products[0];

  // Visual View Mode: '3d' | 'video' | 'gallery'
  const [activeMediaTab, setActiveMediaTab] = useState(product.has3D ? '3d' : 'gallery');
  const [selectedGalleryImg, setSelectedGalleryImg] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);

  // Pincode Delivery Estimator
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState(null);

  // Accordion open states
  const [openAccordions, setOpenAccordions] = useState({
    specs: true,
    description: false,
    box: false,
    warranty: false
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveMediaTab(product.has3D ? '3d' : 'gallery');
    setSelectedGalleryImg(product.image);
    setSelectedColor(product.colors?.[0] || null);
    setQuantity(1);
    setPincodeStatus(null);
  }, [id, product]);

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (pincode.length === 6 && /^\d+$/.test(pincode)) {
      setPincodeStatus({
        valid: true,
        date: getEstimatedDelivery(2),
        message: `Express Delivery by ${getEstimatedDelivery(2)} (FREE)`
      });
    } else {
      setPincodeStatus({
        valid: false,
        message: 'Please enter a valid 6-digit Indian PIN code'
      });
    }
  };

  const handleAddToCart = () => {
    addToCart(product, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedColor, quantity);
    navigate('/checkout');
  };

  const isLiked = isInWishlist(product.id);

  // Similar Products in same category
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="pdp-root">
      {/* Breadcrumbs */}
      <div className="pdp-breadcrumbs-bar">
        <div className="container">
          <div className="breadcrumb-nav">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to={`/products/${product.category}`}>{product.category.toUpperCase()}</Link>
            <ChevronRight size={14} />
            <span className="current-crumb">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container pdp-main-container">
        <div className="pdp-layout-grid">
          {/* ===================================================
              LEFT COLUMN: 3D Visualizer, Video & Multi-Angle Gallery
             =================================================== */}
          <div className="pdp-media-column">
            {/* View Mode Switcher Tabs */}
            <div className="media-mode-tabs">
              {product.has3D && (
                <button
                  onClick={() => setActiveMediaTab('3d')}
                  className={`media-tab-btn ${activeMediaTab === '3d' ? 'active' : ''}`}
                >
                  <Box size={16} /> 3D Interactive Model
                </button>
              )}
              {product.video && (
                <button
                  onClick={() => setActiveMediaTab('video')}
                  className={`media-tab-btn ${activeMediaTab === 'video' ? 'active' : ''}`}
                >
                  <Video size={16} /> Sound Showcase Video
                </button>
              )}
              <button
                onClick={() => setActiveMediaTab('gallery')}
                className={`media-tab-btn ${activeMediaTab === 'gallery' ? 'active' : ''}`}
              >
                <ImageIcon size={16} /> Photo Gallery
              </button>
            </div>

            {/* Active Media Container */}
            <div className="pdp-media-viewer-card">
              {activeMediaTab === '3d' && product.has3D && (
                <div className="pdp-3d-wrapper">
                  <Product3DViewer
                    modelType={product.model || 'headphones-studio'}
                    accentColor={selectedColor?.hex || '#ff1e27'}
                    fallbackImage={product.image}
                    productName={product.name}
                  />
                </div>
              )}

              {activeMediaTab === 'video' && product.video && (
                <div className="pdp-video-wrapper">
                  <ProductVideo
                    videoUrl={product.video}
                    posterImage={product.image}
                    title={product.name}
                  />
                </div>
              )}

              {activeMediaTab === 'gallery' && (
                <div className="pdp-gallery-wrapper">
                  <div className="gallery-large-preview">
                    <img
                      src={selectedGalleryImg}
                      alt={product.name}
                      className="large-preview-img"
                    />
                  </div>
                  {/* Thumbnails strip */}
                  {product.gallery && product.gallery.length > 1 && (
                    <div className="gallery-thumbs-row">
                      {product.gallery.map((img, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedGalleryImg(img)}
                          className={`thumb-btn ${selectedGalleryImg === img ? 'active' : ''}`}
                        >
                          <img src={img} alt={`Angle ${i + 1}`} className="thumb-img" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Media Assurance Tag */}
            <div className="media-assurance-row">
              <span>⚡ 360° Studio Lighting</span>
              <span>•</span>
              <span>Ultra HD Bionic Audio Preview</span>
              <span>•</span>
              <span>Touch Responsive</span>
            </div>
          </div>

          {/* ===================================================
              RIGHT COLUMN: Product Specs, Color, Price, CTAs
             =================================================== */}
          <div className="pdp-details-column">
            {/* Category & Badge */}
            <div className="pdp-badges-row">
              <span className="pdp-cat-tag">{product.category.toUpperCase()}</span>
              {product.badge && <Badge text={product.badge} />}
              <span className="stock-pill">
                <span className="stock-dot"></span> In Stock ({product.stock} units left)
              </span>
            </div>

            {/* Product Title */}
            <h1 className="pdp-product-title">{product.name}</h1>

            {/* Rating & Reviews Bar */}
            <div className="pdp-rating-bar">
              <Rating rating={product.rating} reviewCount={product.reviews} size={16} />
              <span className="verified-stats">| 98% Recommended by Buyers</span>
            </div>

            {/* Price & Savings Box */}
            <div className="pdp-pricing-card">
              <div className="pdp-price-header">
                <PriceDisplay
                  price={product.price}
                  originalPrice={product.originalPrice}
                  discount={product.discount}
                  size="xl"
                />
              </div>
              <p className="inclusive-tax-note">Inclusive of all taxes & doorstep delivery</p>

              {/* EMI Note */}
              <div className="emi-calculator-note">
                <Zap size={14} color="#f59e0b" fill="#f59e0b" />
                <span>Or pay <strong>₹{Math.round(product.price / 3)}/mo</strong> in 3 interest-free EMI with Cardless / UPI</span>
              </div>
            </div>

            {/* Color Swatch Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="pdp-color-picker-section">
                <div className="color-section-header">
                  <span className="color-label-title">
                    COLOR: <strong>{selectedColor?.name || 'Default'}</strong>
                  </span>
                </div>
                <div className="color-swatches-grid">
                  {product.colors.map((color, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedColor(color);
                        if (color.image) setSelectedGalleryImg(color.image);
                      }}
                      className={`color-choice-btn ${selectedColor?.name === color.name ? 'selected' : ''}`}
                    >
                      <span className="choice-swatch-dot" style={{ backgroundColor: color.hex }}></span>
                      <span className="choice-name">{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="pdp-quantity-row">
              <span className="qty-label">QUANTITY:</span>
              <div className="pdp-qty-stepper">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="pdp-stepper-btn"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="pdp-qty-val">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock || 5, q + 1))}
                  className="pdp-stepper-btn"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Primary Purchase Buttons */}
            <div className="pdp-actions-stack">
              <div className="pdp-main-btns-row">
                <button onClick={handleAddToCart} className="btn btn-secondary btn-add-bag">
                  <ShoppingBag size={18} /> Add to Bag
                </button>
                <button onClick={handleBuyNow} className="btn btn-primary btn-buy-now">
                  Buy Now &rarr;
                </button>
              </div>

              <button
                onClick={() => toggleWishlist(product)}
                className={`btn btn-glass btn-wishlist-pdp ${isLiked ? 'liked' : ''}`}
              >
                <Heart size={18} fill={isLiked ? '#ff1e27' : 'none'} color={isLiked ? '#ff1e27' : '#fff'} />
                <span>{isLiked ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Indian Pincode Delivery Checker */}
            <div className="pincode-checker-box">
              <div className="pincode-header">
                <MapPin size={16} color="#ff1e27" />
                <span>Check Estimated Delivery Date</span>
              </div>
              <form onSubmit={handleCheckPincode} className="pincode-form">
                <input
                  type="text"
                  maxLength="6"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-Digit PIN (e.g. 560001)"
                  className="pincode-input"
                />
                <button type="submit" className="pincode-submit-btn">
                  Check
                </button>
              </form>
              {pincodeStatus && (
                <div className={`pincode-result ${pincodeStatus.valid ? 'success' : 'error'}`}>
                  {pincodeStatus.valid ? <Check size={14} color="#10b981" /> : null}
                  <span>{pincodeStatus.message}</span>
                </div>
              )}
            </div>

            {/* Key Acoustic Feature Bullets */}
            <div className="pdp-features-list">
              <h4 className="features-subhead">Key Acoustic Highlights:</h4>
              <ul>
                {product.features?.map((feat, idx) => (
                  <li key={idx}>
                    <Check size={15} color="#ff1e27" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ===================================================
            BELOW SECTION: Specifications, Box, Warranty Accordions
           =================================================== */}
        <div className="pdp-accordions-section">
          <h2 className="section-heading">Detailed Specifications</h2>

          {/* Accordion 1: Technical Specs */}
          <div className="accordion-card">
            <button onClick={() => toggleAccordion('specs')} className="accordion-trigger">
              <span>Technical Specifications</span>
              <ChevronDown size={20} className={`acc-arrow ${openAccordions.specs ? 'open' : ''}`} />
            </button>
            {openAccordions.specs && (
              <div className="accordion-body">
                <div className="specs-table-grid">
                  {product.specifications &&
                    Object.entries(product.specifications).map(([key, val]) => (
                      <div key={key} className="spec-table-row">
                        <span className="spec-table-key">{key}</span>
                        <span className="spec-table-val">{val}</span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Accordion 2: Full Description */}
          <div className="accordion-card">
            <button onClick={() => toggleAccordion('description')} className="accordion-trigger">
              <span>Acoustic Profile & Description</span>
              <ChevronDown size={20} className={`acc-arrow ${openAccordions.description ? 'open' : ''}`} />
            </button>
            {openAccordions.description && (
              <div className="accordion-body">
                <p className="accordion-desc-text">{product.description}</p>
              </div>
            )}
          </div>

          {/* Accordion 3: What's in the box */}
          <div className="accordion-card">
            <button onClick={() => toggleAccordion('box')} className="accordion-trigger">
              <span>What's Inside The Box</span>
              <ChevronDown size={20} className={`acc-arrow ${openAccordions.box ? 'open' : ''}`} />
            </button>
            {openAccordions.box && (
              <div className="accordion-body">
                <ul className="box-items-list">
                  {product.whatsInBox?.map((item, i) => (
                    <li key={i}>
                      <Box size={16} color="#00f0ff" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Accordion 4: Warranty & Replacement */}
          <div className="accordion-card">
            <button onClick={() => toggleAccordion('warranty')} className="accordion-trigger">
              <span>Warranty & Doorstep Replacement Policy</span>
              <ChevronDown size={20} className={`acc-arrow ${openAccordions.warranty ? 'open' : ''}`} />
            </button>
            {openAccordions.warranty && (
              <div className="accordion-body">
                <p className="warranty-lead">
                  🛡️ <strong>{product.warranty || '1 Year Direct Brand Replacement Warranty'}</strong>
                </p>
                <p className="accordion-desc-text">
                  Enjoy complete peace of mind with 100% genuine brand assurance. If your product develops any manufacturing defect within 365 days of purchase, our technician will replace it directly at your doorstep anywhere in India with zero questions asked.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ===================================================
            RELATED PRODUCTS RECOMMENDATION SECTION
           =================================================== */}
        {relatedProducts.length > 0 && (
          <div className="pdp-related-section">
            <div className="section-title-wrap">
              <div>
                <span className="section-tag">SIMILAR AUDIO DROPS</span>
                <h3 className="section-heading">You Might Also Like</h3>
              </div>
              <Link to={`/products/${product.category}`} className="section-view-all">
                View All {product.category.toUpperCase()} &rarr;
              </Link>
            </div>
            <div className="product-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .pdp-root {
          min-height: 100vh;
          background: #08090d;
          padding-bottom: 96px;
        }
        .pdp-breadcrumbs-bar {
          background: #0d0f17;
          border-bottom: 1px solid var(--border-subtle);
          padding: 16px 0;
        }
        .pdp-main-container {
          padding-top: 36px;
        }
        .pdp-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
          margin-bottom: 64px;
        }
        @media (min-width: 1024px) {
          .pdp-layout-grid {
            grid-template-columns: 1.15fr 1fr;
            gap: 56px;
          }
        }

        /* Left Column Media */
        .pdp-media-column {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .media-mode-tabs {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .media-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          color: #cbd5e1;
          font-size: 0.85rem;
          font-weight: 700;
          transition: all 0.2s;
        }
        .media-tab-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }
        .media-tab-btn.active {
          background: var(--accent-primary);
          color: #fff;
          border-color: var(--accent-primary);
          box-shadow: 0 0 16px var(--accent-glow);
        }
        .pdp-media-viewer-card {
          width: 100%;
          min-height: 480px;
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          overflow: hidden;
          position: relative;
        }
        .pdp-3d-wrapper {
          width: 100%;
          height: 480px;
        }
        .pdp-video-wrapper {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .pdp-gallery-wrapper {
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }
        .gallery-large-preview {
          width: 100%;
          height: 360px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .large-preview-img {
          max-width: 80%;
          max-height: 80%;
          object-fit: contain;
          filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.7));
          transition: transform 0.3s;
        }
        .gallery-thumbs-row {
          display: flex;
          gap: 12px;
          margin-top: 16px;
        }
        .thumb-btn {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          border: 1px solid var(--border-subtle);
          background: #151824;
          overflow: hidden;
          padding: 4px;
          transition: all 0.2s;
        }
        .thumb-btn.active {
          border-color: var(--accent-primary);
          box-shadow: 0 0 10px var(--accent-glow);
        }
        .thumb-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .media-assurance-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 0.75rem;
          color: #94a3b8;
        }

        /* Right Column Details */
        .pdp-badges-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          flex-wrap: wrap;
        }
        .pdp-cat-tag {
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--accent-primary);
          letter-spacing: 0.08em;
        }
        .stock-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: #10b981;
          font-weight: 700;
        }
        .stock-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 6px #10b981;
        }
        .pdp-product-title {
          font-size: 2.2rem;
          font-weight: 900;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 12px;
        }
        @media (min-width: 768px) {
          .pdp-product-title {
            font-size: 2.6rem;
          }
        }
        .pdp-rating-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }
        .verified-stats {
          font-size: 0.8rem;
          color: #94a3b8;
        }

        .pdp-pricing-card {
          background: #111420;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 20px 24px;
          margin-bottom: 28px;
        }
        .inclusive-tax-note {
          font-size: 0.8rem;
          color: #94a3b8;
          margin-top: 4px;
        }
        .emi-calculator-note {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid var(--border-subtle);
          font-size: 0.82rem;
          color: #cbd5e1;
        }

        /* Color Picker */
        .pdp-color-picker-section {
          margin-bottom: 24px;
        }
        .color-label-title {
          font-size: 0.85rem;
          font-weight: 800;
          color: #94a3b8;
          letter-spacing: 0.05em;
          display: block;
          margin-bottom: 10px;
        }
        .color-label-title strong {
          color: #fff;
        }
        .color-swatches-grid {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .color-choice-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          padding: 8px 14px;
          border-radius: var(--radius-md);
          color: #cbd5e1;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.2s;
        }
        .color-choice-btn:hover {
          border-color: var(--border-medium);
        }
        .color-choice-btn.selected {
          background: rgba(255, 30, 39, 0.1);
          border-color: var(--accent-primary);
          color: #fff;
        }
        .choice-swatch-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        /* Quantity */
        .pdp-quantity-row {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 28px;
        }
        .qty-label {
          font-size: 0.85rem;
          font-weight: 800;
          color: #94a3b8;
          letter-spacing: 0.05em;
        }
        .pdp-qty-stepper {
          display: flex;
          align-items: center;
          background: #141724;
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
        }
        .pdp-stepper-btn {
          background: none;
          color: #fff;
          font-size: 1.2rem;
          font-weight: 700;
          padding: 6px 16px;
          transition: color 0.2s;
        }
        .pdp-stepper-btn:hover {
          color: var(--accent-primary);
        }
        .pdp-qty-val {
          font-weight: 800;
          font-size: 1rem;
          color: #fff;
          min-width: 24px;
          text-align: center;
        }

        /* Buttons Stack */
        .pdp-actions-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }
        .pdp-main-btns-row {
          display: flex;
          gap: 12px;
        }
        .btn-add-bag {
          flex: 1;
          padding: 16px;
          font-size: 1rem;
        }
        .btn-buy-now {
          flex: 1.2;
          padding: 16px;
          font-size: 1.05rem;
        }
        .btn-wishlist-pdp {
          width: 100%;
          padding: 12px;
          font-size: 0.95rem;
          gap: 10px;
        }
        .btn-wishlist-pdp.liked {
          border-color: var(--accent-primary);
          color: #fff;
        }

        /* Pincode Form */
        .pincode-checker-box {
          background: #11141e;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          padding: 16px 20px;
          margin-bottom: 28px;
        }
        .pincode-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 10px;
        }
        .pincode-form {
          display: flex;
          gap: 8px;
        }
        .pincode-input {
          flex: 1;
          background: #171a27;
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
          padding: 10px 14px;
          color: #fff;
          font-size: 0.9rem;
        }
        .pincode-submit-btn {
          background: var(--accent-primary);
          color: #fff;
          font-weight: 700;
          font-size: 0.85rem;
          padding: 0 18px;
          border-radius: 8px;
        }
        .pincode-result {
          margin-top: 10px;
          font-size: 0.82rem;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .pincode-result.success {
          color: #10b981;
        }
        .pincode-result.error {
          color: #ef4444;
        }

        /* Highlights List */
        .pdp-features-list {
          border-top: 1px solid var(--border-subtle);
          padding-top: 20px;
        }
        .features-subhead {
          font-size: 0.9rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 12px;
        }
        .pdp-features-list ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .pdp-features-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.9rem;
          color: #cbd5e1;
        }

        /* Accordions */
        .pdp-accordions-section {
          margin-top: 64px;
          max-width: 100%;
        }
        .accordion-card {
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          margin-bottom: 12px;
          background: #11141e;
          overflow: hidden;
        }
        .accordion-trigger {
          width: 100%;
          padding: 18px 24px;
          background: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #fff;
          font-size: 1.05rem;
          font-weight: 700;
          text-align: left;
        }
        .acc-arrow {
          transition: transform 0.2s;
          color: #94a3b8;
        }
        .acc-arrow.open {
          transform: rotate(180deg);
          color: var(--accent-primary);
        }
        .accordion-body {
          padding: 0 24px 24px;
        }
        .specs-table-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }
        @media (min-width: 640px) {
          .specs-table-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .spec-table-row {
          display: flex;
          justify-content: space-between;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 6px;
        }
        .spec-table-key {
          font-size: 0.85rem;
          color: #94a3b8;
          font-weight: 600;
        }
        .spec-table-val {
          font-size: 0.85rem;
          color: #fff;
          font-weight: 700;
          text-align: right;
        }
        .accordion-desc-text {
          font-size: 0.95rem;
          line-height: 1.7;
          color: #cbd5e1;
        }
        .box-items-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .box-items-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #cbd5e1;
          font-size: 0.9rem;
        }
        .warranty-lead {
          font-size: 1rem;
          color: #fff;
          margin-bottom: 8px;
        }

        .pdp-related-section {
          margin-top: 80px;
        }
      `}</style>
    </div>
  );
};
