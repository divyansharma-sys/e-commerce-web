import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, Smartphone, Building, Banknote, CheckCircle2, ArrowRight, Lock, MapPin, ChevronRight, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, getEstimatedDelivery } from '../utils/formatters';

export const CheckoutPage = () => {
  const { cart, subtotal, shippingFee, couponDiscount, grandTotal, clearCart } = useCart();
  const { currentUser, addOrder } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Current Checkout Step (1: Address, 2: Delivery Speed, 3: Payment, 4: Review)
  const [currentStep, setCurrentStep] = useState(1);

  // Address Form State
  const [formData, setFormData] = useState({
    fullName: currentUser?.name || 'Arjun Das',
    phone: currentUser?.phone || '9876543210',
    email: currentUser?.email || 'arjun.das@example.com',
    pincode: '560001',
    addressLine: 'Flat 402, Skyline Residency, MG Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    landmark: 'Near Metro Station'
  });

  // Delivery Method State
  const [deliveryMethod, setDeliveryMethod] = useState('standard');

  // Payment Method State: 'upi' | 'card' | 'netbanking' | 'cod'
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('arjun@okhdfcbank');
  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [cardData, setCardData] = useState({
    number: '4532 8910 2341 5567',
    name: 'ARJUN DAS',
    expiry: '08/29',
    cvv: '891'
  });
  const [codCaptcha, setCodCaptcha] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  if (cart.length === 0) {
    return (
      <div className="checkout-empty-wrap">
        <div className="container text-center">
          <h2>Your bag is empty</h2>
          <p>Please add items to your cart before proceeding to checkout.</p>
          <button onClick={() => navigate('/products')} className="btn btn-primary">
            Browse Catalog
          </button>
        </div>
      </div>
    );
  }

  const validateAddress = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errors.phone = 'Valid 10-digit phone number is required';
    if (!formData.pincode.trim() || formData.pincode.length !== 6) errors.pincode = 'Valid 6-digit PIN code is required';
    if (!formData.addressLine.trim()) errors.addressLine = 'Street address is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.state.trim()) errors.state = 'State is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!validateAddress()) {
        addToast('Please fill in all required address fields', 'error');
        return;
      }
    }
    setCurrentStep((s) => s + 1);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handlePlaceOrder = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      // Create new Order object
      const orderData = {
        items: cart,
        subtotal,
        shippingFee: deliveryMethod === 'express' ? shippingFee + 99 : shippingFee,
        discount: couponDiscount,
        total: deliveryMethod === 'express' ? grandTotal + 99 : grandTotal,
        shippingAddress: `${formData.addressLine}, ${formData.city}, ${formData.state} - ${formData.pincode}`,
        recipientName: formData.fullName,
        recipientPhone: formData.phone,
        recipientEmail: formData.email,
        paymentMethod:
          paymentMethod === 'upi'
            ? `UPI (${upiId})`
            : paymentMethod === 'card'
            ? `Credit/Debit Card (Ending in ${cardData.number.slice(-4)})`
            : paymentMethod === 'netbanking'
            ? `Net Banking (${selectedBank})`
            : 'Cash on Delivery',
        deliveryDate: deliveryMethod === 'express' ? getEstimatedDelivery(1) : getEstimatedDelivery(2)
      };

      const placedOrder = addOrder(orderData);
      clearCart();
      setIsSubmitting(false);

      navigate('/order-success', { state: { order: placedOrder } });
    }, 1200);
  };

  const finalDeliveryCost = deliveryMethod === 'express' ? shippingFee + 99 : shippingFee;
  const finalOrderTotal = subtotal + finalDeliveryCost - couponDiscount;

  return (
    <div className="checkout-root">
      <div className="container">
        {/* Step Progress Bar */}
        <div className="checkout-stepper-bar">
          <div className={`step-item ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'done' : ''}`}>
            <span className="step-num">1</span>
            <span className="step-text">Address</span>
          </div>
          <div className={`step-connector ${currentStep >= 2 ? 'active' : ''}`}></div>
          <div className={`step-item ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'done' : ''}`}>
            <span className="step-num">2</span>
            <span className="step-text">Delivery</span>
          </div>
          <div className={`step-connector ${currentStep >= 3 ? 'active' : ''}`}></div>
          <div className={`step-item ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'done' : ''}`}>
            <span className="step-num">3</span>
            <span className="step-text">Payment</span>
          </div>
          <div className={`step-connector ${currentStep >= 4 ? 'active' : ''}`}></div>
          <div className={`step-item ${currentStep >= 4 ? 'active' : ''}`}>
            <span className="step-num">4</span>
            <span className="step-text">Confirmation</span>
          </div>
        </div>

        <div className="checkout-layout-grid">
          {/* Main Checkout Form Box */}
          <div className="checkout-main-panel">
            {/* =========================================
                STEP 1: SHIPPING ADDRESS
               ========================================= */}
            {currentStep === 1 && (
              <div className="step-section animate-slide-up">
                <div className="step-section-header">
                  <MapPin size={22} color="#ff1e27" />
                  <h2>1. Shipping & Contact Details</h2>
                </div>

                <div className="checkout-form-grid">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Arjun Das"
                      className="form-input"
                    />
                    {formErrors.fullName && <span className="input-err-msg">{formErrors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className="form-input"
                    />
                    {formErrors.phone && <span className="input-err-msg">{formErrors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="For invoice and order tracking"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">PIN Code *</label>
                    <input
                      type="text"
                      maxLength="6"
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      placeholder="e.g. 560001"
                      className="form-input"
                    />
                    {formErrors.pincode && <span className="input-err-msg">{formErrors.pincode}</span>}
                  </div>

                  <div className="form-group span-full">
                    <label className="form-label">Flat, House No., Building, Street *</label>
                    <input
                      type="text"
                      value={formData.addressLine}
                      onChange={(e) => setFormData({ ...formData, addressLine: e.target.value })}
                      placeholder="e.g. Flat 402, Skyline Residency, MG Road"
                      className="form-input"
                    />
                    {formErrors.addressLine && <span className="input-err-msg">{formErrors.addressLine}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">City / Town *</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Bengaluru"
                      className="form-input"
                    />
                    {formErrors.city && <span className="input-err-msg">{formErrors.city}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">State *</label>
                    <input
                      type="text"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="e.g. Karnataka"
                      className="form-input"
                    />
                    {formErrors.state && <span className="input-err-msg">{formErrors.state}</span>}
                  </div>
                </div>

                <div className="step-actions-row">
                  <button onClick={handleNextStep} className="btn btn-primary btn-next-step">
                    Continue to Delivery <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* =========================================
                STEP 2: DELIVERY OPTIONS
               ========================================= */}
            {currentStep === 2 && (
              <div className="step-section animate-slide-up">
                <div className="step-section-header">
                  <Truck size={22} color="#ff1e27" />
                  <h2>2. Select Delivery Speed</h2>
                </div>

                <div className="delivery-options-stack">
                  <label className={`delivery-choice-card ${deliveryMethod === 'standard' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'standard'}
                      onChange={() => setDeliveryMethod('standard')}
                    />
                    <div className="delivery-choice-text">
                      <div className="choice-header-row">
                        <strong>Standard Ground Shipping</strong>
                        <span className="choice-badge text-success">
                          {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
                        </span>
                      </div>
                      <p>Estimated delivery by <strong>{getEstimatedDelivery(2)}</strong> via Bluedart / Delhivery</p>
                    </div>
                  </label>

                  <label className={`delivery-choice-card ${deliveryMethod === 'express' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'express'}
                      onChange={() => setDeliveryMethod('express')}
                    />
                    <div className="delivery-choice-text">
                      <div className="choice-header-row">
                        <strong>⚡ VIP Lightning 24-Hour Express</strong>
                        <span className="choice-badge">₹99</span>
                      </div>
                      <p>Guaranteed next-day delivery by <strong>{getEstimatedDelivery(1)}</strong> before 7 PM</p>
                    </div>
                  </label>
                </div>

                <div className="step-actions-row">
                  <button onClick={() => setCurrentStep(1)} className="btn btn-secondary">
                    &larr; Back to Address
                  </button>
                  <button onClick={handleNextStep} className="btn btn-primary btn-next-step">
                    Continue to Payment <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* =========================================
                STEP 3: PAYMENT OPTIONS
               ========================================= */}
            {currentStep === 3 && (
              <div className="step-section animate-slide-up">
                <div className="step-section-header">
                  <CreditCard size={22} color="#ff1e27" />
                  <h2>3. Choose Payment Method</h2>
                </div>

                {/* Payment Option Tabs */}
                <div className="payment-method-selector">
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`pay-tab-btn ${paymentMethod === 'upi' ? 'active' : ''}`}
                  >
                    <Smartphone size={18} /> UPI (GPay/PhonePe)
                  </button>
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`pay-tab-btn ${paymentMethod === 'card' ? 'active' : ''}`}
                  >
                    <CreditCard size={18} /> Credit / Debit Card
                  </button>
                  <button
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`pay-tab-btn ${paymentMethod === 'netbanking' ? 'active' : ''}`}
                  >
                    <Building size={18} /> Net Banking
                  </button>
                  <button
                    onClick={() => setPaymentMethod('cod')}
                    className={`pay-tab-btn ${paymentMethod === 'cod' ? 'active' : ''}`}
                  >
                    <Banknote size={18} /> Cash On Delivery
                  </button>
                </div>

                {/* Sub-form: UPI */}
                {paymentMethod === 'upi' && (
                  <div className="pay-content-panel">
                    <h4 className="pay-panel-title">Instant UPI Verification</h4>
                    <p className="pay-panel-sub">Scan simulated QR or enter your Virtual Payment Address (VPA)</p>

                    <div className="upi-demo-box">
                      <div className="upi-qr-placeholder">
                        <div className="qr-box-inner">
                          <Smartphone size={32} color="#00f0ff" />
                          <span>QR Demo Active</span>
                        </div>
                      </div>

                      <div className="upi-input-group">
                        <label className="form-label">UPI ID / VPA</label>
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="e.g. yourname@okhdfcbank"
                          className="form-input"
                        />
                        <div className="upi-apps-badges">
                          <span>Google Pay</span>
                          <span>PhonePe</span>
                          <span>Paytm UPI</span>
                          <span>BHIM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sub-form: Credit/Debit Card */}
                {paymentMethod === 'card' && (
                  <div className="pay-content-panel">
                    {/* Live Interactive Card Graphic */}
                    <div className="interactive-card-mockup">
                      <div className="card-mock-top">
                        <span className="card-chip"></span>
                        <span className="card-type-label">PLATINUM</span>
                      </div>
                      <div className="card-mock-number">{cardData.number}</div>
                      <div className="card-mock-bottom">
                        <div>
                          <span className="card-subhead">CARD HOLDER</span>
                          <span className="card-holder-name">{cardData.name}</span>
                        </div>
                        <div>
                          <span className="card-subhead">EXPIRES</span>
                          <span className="card-expiry-val">{cardData.expiry}</span>
                        </div>
                      </div>
                    </div>

                    <div className="checkout-form-grid" style={{ marginTop: '20px' }}>
                      <div className="form-group span-full">
                        <label className="form-label">Card Number</label>
                        <input
                          type="text"
                          value={cardData.number}
                          onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Name on Card</label>
                        <input
                          type="text"
                          value={cardData.name}
                          onChange={(e) => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          maxLength="5"
                          value={cardData.expiry}
                          onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                          className="form-input"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Sub-form: Net Banking */}
                {paymentMethod === 'netbanking' && (
                  <div className="pay-content-panel">
                    <h4 className="pay-panel-title">Select Bank</h4>
                    <div className="banks-grid">
                      {['HDFC', 'SBI', 'ICICI', 'Axis Bank', 'Kotak', 'Punjab National Bank'].map((bank) => (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`bank-select-btn ${selectedBank === bank ? 'active' : ''}`}
                        >
                          {bank}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sub-form: Cash On Delivery */}
                {paymentMethod === 'cod' && (
                  <div className="pay-content-panel">
                    <h4 className="pay-panel-title">Cash on Delivery (COD)</h4>
                    <p className="pay-panel-sub">
                      Pay cash to courier partner upon doorstep arrival. Exact cash amount is appreciated.
                    </p>
                    <div className="cod-security-pill">
                      <ShieldCheck size={16} color="#10b981" />
                      <span>Zero extra handling fees. 100% Free COD option.</span>
                    </div>
                  </div>
                )}

                <div className="step-actions-row">
                  <button onClick={() => setCurrentStep(2)} className="btn btn-secondary">
                    &larr; Back to Delivery
                  </button>
                  <button onClick={handleNextStep} className="btn btn-primary btn-next-step">
                    Review Order <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* =========================================
                STEP 4: ORDER REVIEW & PLACE ORDER
               ========================================= */}
            {currentStep === 4 && (
              <div className="step-section animate-slide-up">
                <div className="step-section-header">
                  <ShieldCheck size={22} color="#10b981" />
                  <h2>4. Final Review & Confirmation</h2>
                </div>

                <div className="review-summary-cards">
                  {/* Address Summary */}
                  <div className="review-block">
                    <div className="review-block-header">
                      <strong>Deliver To:</strong>
                      <button onClick={() => setCurrentStep(1)} className="review-edit-btn">Edit</button>
                    </div>
                    <p>{formData.fullName} ({formData.phone})</p>
                    <p>{formData.addressLine}, {formData.city}, {formData.state} - {formData.pincode}</p>
                  </div>

                  {/* Payment Summary */}
                  <div className="review-block">
                    <div className="review-block-header">
                      <strong>Payment Selected:</strong>
                      <button onClick={() => setCurrentStep(3)} className="review-edit-btn">Edit</button>
                    </div>
                    <p className="pay-method-chosen">
                      {paymentMethod === 'upi' && `UPI ID: ${upiId}`}
                      {paymentMethod === 'card' && `Card: **** **** **** ${cardData.number.slice(-4)}`}
                      {paymentMethod === 'netbanking' && `Net Banking: ${selectedBank}`}
                      {paymentMethod === 'cod' && 'Cash on Delivery upon Doorstep Arrival'}
                    </p>
                  </div>
                </div>

                <div className="step-actions-row">
                  <button onClick={() => setCurrentStep(3)} className="btn btn-secondary">
                    &larr; Back to Payment
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                    className="btn btn-primary btn-place-order"
                  >
                    {isSubmitting ? 'Securing Order...' : `Place Order • ${formatPrice(finalOrderTotal)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary Sidebar */}
          <div className="checkout-summary-panel">
            <div className="summary-sticky-card">
              <h3 className="summary-title">Order Summary ({cart.length} drops)</h3>

              <div className="checkout-items-preview">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="checkout-mini-row">
                    <img src={item.image} alt={item.name} className="mini-thumb" />
                    <div className="mini-info">
                      <span className="mini-name">{item.name}</span>
                      <span className="mini-qty">Qty: {item.quantity}</span>
                    </div>
                    <span className="mini-total">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="summary-totals-box">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="summary-line text-success">
                    <span>Coupon Discount</span>
                    <span>- {formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="summary-line">
                  <span>Shipping Fee</span>
                  <span>
                    {finalDeliveryCost === 0 ? (
                      <strong className="text-success">FREE</strong>
                    ) : (
                      formatPrice(finalDeliveryCost)
                    )}
                  </span>
                </div>
                <div className="summary-line grand-total-line">
                  <span>Total Payable</span>
                  <span className="grand-price">{formatPrice(finalOrderTotal)}</span>
                </div>
              </div>

              <div className="security-guarantee-note">
                <Lock size={15} color="#10b981" />
                <span>100% Encrypted Indian Gateway Simulation</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .checkout-root {
          min-height: 100vh;
          background: #08090d;
          padding: 40px 0 96px;
        }
        .checkout-empty-wrap {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .checkout-stepper-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 40px;
          max-width: 680px;
          margin-left: auto;
          margin-right: auto;
        }
        .step-item {
          display: flex;
          align-items: center;
          gap: 8px;
          opacity: 0.5;
          transition: all 0.2s;
        }
        .step-item.active {
          opacity: 1;
        }
        .step-num {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          font-weight: 800;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .step-item.active .step-num {
          background: var(--accent-primary);
          box-shadow: 0 0 10px var(--accent-glow);
        }
        .step-text {
          font-size: 0.85rem;
          font-weight: 700;
          color: #fff;
        }
        .step-connector {
          flex: 1;
          height: 2px;
          background: rgba(255, 255, 255, 0.1);
        }
        .step-connector.active {
          background: var(--accent-primary);
        }

        .checkout-layout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }
        @media (min-width: 1024px) {
          .checkout-layout-grid {
            grid-template-columns: 1.6fr 1fr;
          }
        }

        .checkout-main-panel {
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 32px;
        }
        @media (max-width: 640px) {
          .checkout-main-panel {
            padding: 20px;
          }
        }
        .step-section-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 16px;
        }
        .step-section-header h2 {
          font-size: 1.4rem;
        }

        .checkout-form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }
        @media (min-width: 600px) {
          .checkout-form-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .span-full {
          grid-column: 1 / -1;
        }
        .input-err-msg {
          color: #ef4444;
          font-size: 0.75rem;
          margin-top: 4px;
          display: block;
        }

        .step-actions-row {
          display: flex;
          justify-content: space-between;
          margin-top: 32px;
          gap: 16px;
        }
        .btn-next-step, .btn-place-order {
          margin-left: auto;
          padding: 14px 28px;
        }

        /* Delivery Speed */
        .delivery-options-stack {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .delivery-choice-card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 16px 20px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .delivery-choice-card.selected {
          background: rgba(255, 30, 39, 0.08);
          border-color: var(--accent-primary);
        }
        .delivery-choice-text {
          flex: 1;
        }
        .choice-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 4px;
        }
        .choice-badge {
          font-size: 0.8rem;
          font-weight: 800;
          color: #fff;
        }

        /* Payment Selector */
        .payment-method-selector {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-bottom: 24px;
        }
        .pay-tab-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 14px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          color: #cbd5e1;
          font-size: 0.85rem;
          font-weight: 700;
          transition: all 0.2s;
        }
        .pay-tab-btn.active {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: #fff;
        }
        .pay-content-panel {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 24px;
        }
        .pay-panel-title {
          font-size: 1.1rem;
          margin-bottom: 6px;
        }
        .pay-panel-sub {
          font-size: 0.85rem;
          color: #94a3b8;
          margin-bottom: 20px;
        }

        .upi-demo-box {
          display: flex;
          gap: 24px;
          align-items: center;
          flex-wrap: wrap;
        }
        .upi-qr-placeholder {
          width: 130px;
          height: 130px;
          background: #141724;
          border: 1px dashed rgba(0, 240, 255, 0.4);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .qr-box-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          font-size: 0.7rem;
          color: #00f0ff;
          font-weight: 700;
        }
        .upi-input-group {
          flex: 1;
          min-width: 220px;
        }
        .upi-apps-badges {
          display: flex;
          gap: 8px;
          margin-top: 10px;
        }
        .upi-apps-badges span {
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 2px 8px;
          border-radius: 4px;
          color: #94a3b8;
        }

        /* Interactive Card Mockup */
        .interactive-card-mockup {
          max-width: 340px;
          background: linear-gradient(135deg, #1e2230 0%, #11131a 100%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: var(--radius-lg);
          padding: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
        }
        .card-mock-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .card-chip {
          width: 36px;
          height: 26px;
          background: #d4af37;
          border-radius: 4px;
        }
        .card-type-label {
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: #94a3b8;
        }
        .card-mock-number {
          font-family: monospace;
          font-size: 1.25rem;
          letter-spacing: 0.1em;
          color: #fff;
          margin-bottom: 20px;
        }
        .card-mock-bottom {
          display: flex;
          justify-content: space-between;
        }
        .card-subhead {
          display: block;
          font-size: 0.65rem;
          color: #64748b;
        }
        .card-holder-name, .card-expiry-val {
          font-size: 0.85rem;
          font-weight: 700;
          color: #fff;
        }

        .banks-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }
        .bank-select-btn {
          padding: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          color: #fff;
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: 0.85rem;
          transition: all 0.2s;
        }
        .bank-select-btn.active {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
        }

        .cod-security-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          padding: 10px 14px;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          color: #fff;
        }

        /* Review Summary */
        .review-summary-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .review-block {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 16px;
        }
        .review-block-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
          color: #fff;
        }
        .review-edit-btn {
          background: none;
          color: var(--accent-primary);
          font-weight: 700;
          font-size: 0.8rem;
        }

        /* Right Summary Sidebar */
        .summary-sticky-card {
          position: sticky;
          top: 96px;
          background: #0e111a;
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: 24px;
        }
        .summary-title {
          font-size: 1.2rem;
          margin-bottom: 20px;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 12px;
        }
        .checkout-items-preview {
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-height: 240px;
          overflow-y: auto;
          margin-bottom: 20px;
          padding-right: 6px;
        }
        .checkout-mini-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .mini-thumb {
          width: 44px;
          height: 44px;
          border-radius: 6px;
          object-fit: cover;
        }
        .mini-info {
          flex: 1;
        }
        .mini-name {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #fff;
          line-height: 1.25;
        }
        .mini-qty {
          font-size: 0.75rem;
          color: #64748b;
        }
        .mini-total {
          font-weight: 700;
          color: #fff;
          font-size: 0.9rem;
        }
        .summary-totals-box {
          display: flex;
          flex-direction: column;
          gap: 10px;
          border-top: 1px solid var(--border-subtle);
          padding-top: 16px;
          margin-bottom: 20px;
        }
        .summary-line {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 0.9rem;
        }
        .grand-total-line {
          border-top: 1px solid var(--border-subtle);
          padding-top: 10px;
          color: #fff;
          font-size: 1.15rem;
          font-weight: 800;
        }
        .grand-price {
          font-family: 'Outfit', sans-serif;
          font-size: 1.4rem;
        }
        .security-guarantee-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 0.75rem;
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
};
