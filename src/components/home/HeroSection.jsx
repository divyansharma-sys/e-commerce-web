import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Zap, Volume2, Shield, ChevronDown } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="hero-section-root">
      {/* Background HTML5 Looping Video */}
      <div className="hero-video-wrapper">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80"
          className="hero-bg-video"
        >
          <source
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            type="video/mp4"
          />
        </video>
        {/* Dark Cinematic Gradient Vignette Overlay */}
        <div className="hero-dark-overlay"></div>
        <div className="hero-mesh-glow"></div>
      </div>

      {/* Hero Foreground Content */}
      <div className="container hero-content-container">
        <div className="hero-text-block animate-slide-up">
          {/* Animated Category Tag */}
          <div className="hero-pill-badge">
            <span className="dot-radar"></span>
            <span>NEXT-GEN BIONIC BASS & HYBRID ANC</span>
          </div>

          {/* Main Display Headline */}
          <h1 className="hero-headline">
            UNLEASH <br />
            <span className="text-gradient">THE DROP.</span>
          </h1>

          <p className="hero-subtext">
            Engineered for pure low-frequency adrenaline. 40mm Bionic Bass drivers, 35dB Active Noise Cancellation, and 70 hours of non-stop battery power.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta-group">
            <Link to="/products" className="btn btn-primary btn-hero-primary">
              Shop The Drops <ArrowRight size={18} />
            </Link>
            <Link to="/product/aura-bass-450-wireless" className="btn btn-secondary btn-hero-secondary">
              <Box size={18} color="#00f0ff" /> Explore 3D Model
            </Link>
          </div>

          {/* Key Audio Specs Bar */}
          <div className="hero-specs-row">
            <div className="spec-item">
              <span className="spec-val">70H</span>
              <span className="spec-label">Playback</span>
            </div>
            <div className="spec-divider"></div>
            <div className="spec-item">
              <span className="spec-val">40ms</span>
              <span className="spec-label">BEAST™ Latency</span>
            </div>
            <div className="spec-divider"></div>
            <div className="spec-item">
              <span className="spec-val">35dB</span>
              <span className="spec-label">Hybrid ANC</span>
            </div>
            <div className="spec-divider"></div>
            <div className="spec-item">
              <span className="spec-val">ENx™</span>
              <span className="spec-label">Quad Mics</span>
            </div>
          </div>
        </div>

        {/* Floating Interactive 3D Teaser Card on Desktop */}
        <div className="hero-floating-card animate-float">
          <div className="floating-card-glass">
            <div className="card-tag-row">
              <span className="floating-badge">FLAGSHIP DROP</span>
              <span className="live-view-count">🔥 2.4k Viewing</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
              alt="Aura Bass 450 Studio Edition"
              className="floating-product-img"
            />
            <div className="floating-product-info">
              <h4>Aura Bass 450 Studio ANC</h4>
              <p>40mm Bionic Drivers • Spatial Audio</p>
              <div className="floating-price-row">
                <span className="float-price">₹1,699</span>
                <span className="float-mrp">₹3,990</span>
                <span className="float-off">57% OFF</span>
              </div>
            </div>
            <Link to="/product/aura-bass-450-wireless" className="btn btn-primary btn-sm-float">
              Inspect in 3D &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Cinematic Scroll Indicator */}
      <a href="#categories" className="hero-scroll-prompt" aria-label="Scroll to categories">
        <span className="scroll-txt">EXPLORE SOUND</span>
        <ChevronDown size={20} className="scroll-chevron-bounce" />
      </a>

      <style>{`
        .hero-section-root {
          position: relative;
          min-height: calc(100vh - var(--header-height));
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 60px 0 80px;
        }
        .hero-video-wrapper {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 1;
        }
        .hero-bg-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.04);
          filter: brightness(0.65) contrast(1.1);
        }
        .hero-dark-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 60% 40%, rgba(9, 10, 16, 0.4) 0%, rgba(8, 9, 13, 0.95) 75%),
                      linear-gradient(to top, #08090d 0%, transparent 40%),
                      linear-gradient(to bottom, rgba(8, 9, 13, 0.8) 0%, transparent 30%);
        }
        .hero-mesh-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255, 30, 39, 0.25) 0%, transparent 70%);
          top: 15%;
          left: 10%;
          filter: blur(80px);
          pointer-events: none;
        }

        .hero-content-container {
          position: relative;
          z-index: 5;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 40px;
        }
        .hero-text-block {
          max-width: 680px;
        }
        .hero-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 30, 39, 0.12);
          border: 1px solid rgba(255, 30, 39, 0.35);
          color: #ff334b;
          font-size: 0.78rem;
          font-weight: 800;
          padding: 6px 14px;
          border-radius: 9999px;
          letter-spacing: 0.1em;
          margin-bottom: 20px;
        }
        .dot-radar {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #ff1e27;
          box-shadow: 0 0 10px #ff1e27;
        }

        .hero-headline {
          font-size: 3.2rem;
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #fff;
          margin-bottom: 20px;
          text-transform: uppercase;
        }
        @media (min-width: 640px) {
          .hero-headline {
            font-size: 4.5rem;
          }
        }
        @media (min-width: 1024px) {
          .hero-headline {
            font-size: 5.5rem;
          }
        }
        .text-gradient {
          background: linear-gradient(135deg, #ff1e27 20%, #ff6b4a 60%, #ffffff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 35px rgba(255, 30, 39, 0.5));
        }
        .hero-subtext {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #cbd5e1;
          margin-bottom: 32px;
          max-width: 540px;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }
        .btn-hero-primary {
          padding: 16px 36px;
          font-size: 1.05rem;
        }
        .btn-hero-secondary {
          padding: 16px 28px;
          font-size: 1rem;
        }

        .hero-specs-row {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 14px 20px;
          background: rgba(18, 21, 30, 0.6);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          backdrop-filter: blur(12px);
          max-width: max-content;
        }
        .spec-item {
          display: flex;
          flex-direction: column;
        }
        .spec-val {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1.25rem;
          color: #fff;
          line-height: 1;
        }
        .spec-label {
          font-size: 0.72rem;
          color: #94a3b8;
          font-weight: 600;
          margin-top: 4px;
        }
        .spec-divider {
          width: 1px;
          height: 28px;
          background: rgba(255, 255, 255, 0.1);
        }
        @media (max-width: 600px) {
          .hero-specs-row {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
            width: 100%;
            max-width: 100%;
          }
          .spec-divider {
            display: none;
          }
        }

        /* Floating 3D Showcase Card on Hero Right */
        .hero-floating-card {
          display: none;
          flex-shrink: 0;
          width: 340px;
        }
        @media (min-width: 1024px) {
          .hero-floating-card {
            display: block;
          }
        }
        .floating-card-glass {
          background: rgba(20, 24, 35, 0.85);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: var(--radius-xl);
          padding: 24px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 30, 39, 0.2);
        }
        .card-tag-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        .floating-badge {
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--accent-primary);
          background: rgba(255, 30, 39, 0.15);
          padding: 3px 8px;
          border-radius: 4px;
        }
        .live-view-count {
          font-size: 0.75rem;
          color: #94a3b8;
          font-weight: 600;
        }
        .floating-product-img {
          width: 100%;
          height: 200px;
          object-fit: contain;
          margin: 12px 0;
          filter: drop-shadow(0 15px 25px rgba(0, 0, 0, 0.6));
          transition: transform 0.3s;
        }
        .floating-card-glass:hover .floating-product-img {
          transform: scale(1.05) rotate(-2deg);
        }
        .floating-product-info h4 {
          font-size: 1.15rem;
          margin-bottom: 4px;
        }
        .floating-product-info p {
          font-size: 0.8rem;
          color: #94a3b8;
          margin-bottom: 10px;
        }
        .floating-price-row {
          display: flex;
          align-items: baseline;
          gap: 8px;
          margin-bottom: 16px;
        }
        .float-price {
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 1.35rem;
          color: #fff;
        }
        .float-mrp {
          font-size: 0.85rem;
          color: #64748b;
          text-decoration: line-through;
        }
        .float-off {
          font-size: 0.75rem;
          font-weight: 800;
          color: #10b981;
        }
        .btn-sm-float {
          width: 100%;
          padding: 10px;
          font-size: 0.88rem;
        }

        .hero-scroll-prompt {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          color: #94a3b8;
          z-index: 10;
          transition: color 0.2s;
        }
        .hero-scroll-prompt:hover {
          color: #fff;
        }
        .scroll-txt {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.15em;
        }
        .scroll-chevron-bounce {
          animation: bounce 1.8s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
};
