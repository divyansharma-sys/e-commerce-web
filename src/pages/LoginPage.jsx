import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('arjun.das@example.com');
  const [password, setPassword] = useState('password123');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/profile';

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(email, password);
    if (ok) {
      navigate(from, { replace: true });
    }
  };

  const handleQuickDemoLogin = () => {
    login('basshead.vip@aura.in', 'demo123');
    navigate(from, { replace: true });
  };

  return (
    <div className="auth-page-root">
      <div className="container auth-container">
        <div className="auth-card glass-panel animate-slide-up">
          <div className="auth-header text-center">
            <span className="auth-brand-logo">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <path d="M12 28L24 8L20 22H36L22 42L26 28H12Z" fill="#ff1e27" />
              </svg>
            </span>
            <h1 className="auth-title">Welcome Back to AURA</h1>
            <p className="auth-sub">Enter your credentials to access your audio orders & VIP perks.</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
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
              <div className="label-flex-row">
                <label className="form-label">Password</label>
                <a href="#forgot" className="forgot-link">Forgot?</a>
              </div>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-auth-submit">
              Sign In to Account <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={handleQuickDemoLogin}
              className="btn btn-secondary btn-demo-login"
            >
              1-Click Demo Login
            </button>
          </form>

          <div className="auth-footer text-center">
            <p>
              Don't have an AURA account?{' '}
              <Link to="/register" className="auth-switch-link">
                Create Account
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
          max-width: 460px;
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
        .auth-brand-logo {
          display: inline-block;
          margin-bottom: 12px;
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
        .label-flex-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .forgot-link {
          font-size: 0.75rem;
          color: var(--accent-primary);
        }
        .btn-auth-submit {
          width: 100%;
          padding: 14px;
          font-size: 1rem;
          margin-top: 10px;
          margin-bottom: 12px;
        }
        .btn-demo-login {
          width: 100%;
          padding: 12px;
          font-size: 0.88rem;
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
