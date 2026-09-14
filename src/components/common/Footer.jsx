import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Send, ShieldCheck, Truck, RefreshCw, Headphones, Check } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      addToast('Subscribed to AURA Insider VIP drops!', 'success');
      setEmail('');
    } else {
      addToast('Please enter a valid email address', 'error');
    }
  };

  const toggleAccordion = (sectionKey) => {
    setOpenSection(openSection === sectionKey ? null : sectionKey);
  };

  return (
    <footer className="footer-root">
      {/* Brand Value Pillars / Assurance Bar */}
      <div className="footer-pillars-wrap">
        <div className="container">
          <div className="footer-pillars-grid">
            <div className="pillar-item">
              <div className="pillar-icon">
                <Truck size={24} color="#ff1e27" />
              </div>
              <div className="pillar-text">
                <h4>Free Express Shipping</h4>
                <p>On all orders above ₹499 across India</p>
              </div>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon">
                <ShieldCheck size={24} color="#ff1e27" />
              </div>
              <div className="pillar-text">
                <h4>1 Year Replacement</h4>
                <p>Hassle-free direct brand doorstep warranty</p>
              </div>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon">
                <RefreshCw size={24} color="#ff1e27" />
              </div>
              <div className="pillar-text">
                <h4>7 Days Easy Replacement</h4>
                <p>Instant replacement for defective items</p>
              </div>
            </div>

            <div className="pillar-item">
              <div className="pillar-icon">
                <Headphones size={24} color="#ff1e27" />
              </div>
              <div className="pillar-text">
                <h4>24/7 Priority Support</h4>
                <p>Live audio experts ready to assist you</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="container footer-main-content">
        <div className="footer-grid">
          {/* Brand & Newsletter Column */}
          <div className="footer-col-brand">
            <Link to="/" className="footer-brand-logo">
              <span className="logo-svg">
                <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                  <path d="M12 28L24 8L20 22H36L22 42L26 28H12Z" fill="#ff1e27" />
                </svg>
              </span>
              <span className="brand-text">AURA.</span>
            </Link>
            <p className="brand-mission">
              Engineered for everyday high-performance and deep bionic bass. Join over 2 Million bassheads plugging into pure audio nirvana.
            </p>

            <div className="newsletter-box">
              <span className="newsletter-title">BE THE FIRST TO HEAR NEW DROPS</span>
              {subscribed ? (
                <div className="newsletter-success">
                  <Check size={18} color="#10b981" />
                  <span>You're officially on the VIP Drop list!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="newsletter-form">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="newsletter-input"
                    required
                  />
                  <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Shop Column */}
          <div className="footer-col">
            <h4 className="footer-col-heading" onClick={() => toggleAccordion('shop')}>
              Shop <ChevronDown size={16} className={`footer-chevron ${openSection === 'shop' ? 'open' : ''}`} />
            </h4>
            <ul className={`footer-links-list ${openSection === 'shop' ? 'is-open' : ''}`}>
              <li><Link to="/products/earbuds">True Wireless Earbuds</Link></li>
              <li><Link to="/products/headphones">Over-Ear Headphones</Link></li>
              <li><Link to="/products/neckbands">Wireless Neckbands</Link></li>
              <li><Link to="/products/smartwatches">Smartwatches</Link></li>
              <li><Link to="/products/speakers">Bluetooth Speakers</Link></li>
              <li><Link to="/products/soundbars">Home Theatre Soundbars</Link></li>
              <li><Link to="/products/gaming">Immortal Gaming</Link></li>
              <li><Link to="/products/accessories">Chargers & Cables</Link></li>
            </ul>
          </div>

          {/* Support Column */}
          <div className="footer-col">
            <h4 className="footer-col-heading" onClick={() => toggleAccordion('support')}>
              Support <ChevronDown size={16} className={`footer-chevron ${openSection === 'support' ? 'open' : ''}`} />
            </h4>
            <ul className={`footer-links-list ${openSection === 'support' ? 'is-open' : ''}`}>
              <li><Link to="/orders">Track Your Order</Link></li>
              <li><Link to="/profile">Warranty Registration</Link></li>
              <li><a href="#support">Service Centers in India</a></li>
              <li><a href="#shipping">Shipping Policy</a></li>
              <li><a href="#returns">Replacement Policy</a></li>
              <li><a href="#faq">Frequently Asked Questions</a></li>
              <li><a href="#contact">Contact Support (1800-AURA)</a></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="footer-col">
            <h4 className="footer-col-heading" onClick={() => toggleAccordion('company')}>
              Company <ChevronDown size={16} className={`footer-chevron ${openSection === 'company' ? 'open' : ''}`} />
            </h4>
            <ul className={`footer-links-list ${openSection === 'company' ? 'is-open' : ''}`}>
              <li><a href="#about">About AURA Sound</a></li>
              <li><a href="#careers">Careers & Engineering</a></li>
              <li><a href="#news">Press & Media</a></li>
              <li><a href="#sustainability">E-Waste & Sustainability</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#security">Security Bug Bounty</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Payments & Copyright */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} AURA Sound Innovations Pvt. Ltd. All rights reserved. Made with ❤️ for Indian Bassheads.
          </p>

          <div className="payment-badges-row">
            <span className="pay-tag">UPI</span>
            <span className="pay-tag">Google Pay</span>
            <span className="pay-tag">PhonePe</span>
            <span className="pay-tag">Paytm</span>
            <span className="pay-tag">RuPay</span>
            <span className="pay-tag">Visa</span>
            <span className="pay-tag">Mastercard</span>
            <span className="pay-tag">Cash On Delivery</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-root {
          background: #07080b;
          border-top: 1px solid var(--border-subtle);
          margin-top: 60px;
        }
        .footer-pillars-wrap {
          border-bottom: 1px solid var(--border-subtle);
          padding: 36px 0;
          background: rgba(14, 16, 24, 0.4);
        }
        .footer-pillars-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 24px;
        }
        @media (min-width: 640px) {
          .footer-pillars-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .footer-pillars-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .pillar-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }
        .pillar-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(255, 30, 39, 0.1);
          border: 1px solid rgba(255, 30, 39, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pillar-text h4 {
          font-size: 0.95rem;
          margin-bottom: 2px;
        }
        .pillar-text p {
          font-size: 0.8rem;
          color: #94a3b8;
          line-height: 1.35;
        }

        .footer-main-content {
          padding-top: 56px;
          padding-bottom: 36px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          margin-bottom: 48px;
        }
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 48px;
          }
        }
        .footer-col-brand {
          max-width: 360px;
        }
        .footer-brand-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 14px;
        }
        .footer-brand-logo .brand-text {
          font-family: 'Outfit', sans-serif;
          font-size: 1.8rem;
          font-weight: 900;
          color: #fff;
        }
        .brand-mission {
          font-size: 0.88rem;
          line-height: 1.6;
          color: #94a3b8;
          margin-bottom: 24px;
        }
        .newsletter-title {
          display: block;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #fff;
          margin-bottom: 10px;
        }
        .newsletter-form {
          display: flex;
          gap: 8px;
        }
        .newsletter-input {
          flex: 1;
          background: #141622;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 12px 14px;
          color: #fff;
          font-size: 0.88rem;
        }
        .newsletter-btn {
          background: var(--accent-primary);
          color: #fff;
          padding: 0 16px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
        }
        .newsletter-btn:hover {
          background: var(--accent-hover);
        }
        .newsletter-success {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          color: #10b981;
        }

        .footer-col-heading {
          font-size: 1.05rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .footer-chevron {
          display: none;
        }
        @media (max-width: 768px) {
          .footer-chevron {
            display: block;
            transition: transform 0.2s;
          }
          .footer-chevron.open {
            transform: rotate(180deg);
          }
          .footer-links-list {
            display: none;
          }
          .footer-links-list.is-open {
            display: flex !important;
            padding-bottom: 16px;
          }
          .footer-col-heading {
            cursor: pointer;
            padding: 12px 0;
            border-bottom: 1px solid var(--border-subtle);
            margin-bottom: 0;
          }
        }
        .footer-links-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-links-list a {
          color: #94a3b8;
          font-size: 0.88rem;
          transition: color 0.2s, transform 0.2s;
          display: inline-block;
        }
        .footer-links-list a:hover {
          color: #fff;
          transform: translateX(3px);
        }

        .footer-bottom-bar {
          border-top: 1px solid var(--border-subtle);
          padding-top: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }
        .copyright-text {
          font-size: 0.8rem;
          color: #64748b;
        }
        .payment-badges-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .pay-tag {
          font-size: 0.7rem;
          font-weight: 700;
          color: #94a3b8;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          padding: 4px 8px;
          border-radius: 4px;
        }
      `}</style>
    </footer>
  );
};
