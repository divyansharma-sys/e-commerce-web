import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = register(name, email, password, phone);
    if (ok) {
      navigate('/profile');
    }
  };

  return (
    <div className="auth-page-root">
      <div className="container auth-container">
        <div className="auth-card glass-panel animate-slide-up">
          <div className="auth-header text-center">
            <h1 className="auth-title">Create AURA Account</h1>
            <p className="auth-sub">Unlock VIP drop access, warranty registrations & member pricing.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Arjun Das"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <div className="input-with-icon">
                <Phone size={18} className="input-icon" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit phone number"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-auth-submit">
              Join the Tribe <ArrowRight size={18} />
            </button>
          </form>

          <div className="auth-footer text-center">
            <p>
              Already an AURA member?{' '}
              <Link to="/login" className="auth-switch-link">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .auth-page-root {
          min-height: 80vh;
          background: #08090d;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
        }
        .auth-container {
          max-width: 480px;
          margin: 0 auto;
        }
        .auth-card {
          padding: 40px;
          border-radius: var(--radius-xl);
          background: #0e111a;
          border: 1px solid var(--border-medium);
        }
        @media (max-width: 480px) {
          .auth-card {
            padding: 24px;
          }
        }
        .auth-title {
          font-size: 1.8rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 8px;
        }
        .auth-sub {
          font-size: 0.88rem;
          color: #94a3b8;
          margin-bottom: 28px;
          line-height: 1.5;
        }
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
        }
        .input-with-icon .form-input {
          padding-left: 44px;
        }
        .btn-auth-submit {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
          margin-top: 10px;
          margin-bottom: 24px;
        }
        .auth-footer {
          border-top: 1px solid var(--border-subtle);
          padding-top: 20px;
          font-size: 0.88rem;
          color: #94a3b8;
        }
        .auth-switch-link {
          color: var(--accent-primary);
          font-weight: 700;
        }
      `}</style>
    </div>
  );
};
