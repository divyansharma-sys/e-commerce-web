import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, Heart, ShoppingBag, X } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    const newToast = { id, message, type };
    
    setToasts((prev) => [...prev.slice(-3), newToast]); // Keep maximum 4 visible

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'cart':
        return <ShoppingBag size={18} color="#ff1e27" />;
      case 'wishlist':
        return <Heart size={18} color="#ff1e27" fill="#ff1e27" />;
      case 'error':
        return <AlertCircle size={18} color="#ef4444" />;
      case 'info':
        return <Info size={18} color="#00f0ff" />;
      case 'success':
      default:
        return <CheckCircle2 size={18} color="#10b981" />;
    }
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="toast-container" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast-card toast-${toast.type} animate-slide-up`}>
            <div className="toast-icon">{getIcon(toast.type)}</div>
            <div className="toast-message">{toast.message}</div>
            <button
              onClick={() => removeToast(toast.id)}
              className="toast-close"
              aria-label="Close notification"
            >
              <X size={15} />
            </button>
          </div>
        ))}
      </div>

      <style>{`
        .toast-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-width: 380px;
          width: calc(100% - 48px);
          pointer-events: none;
        }
        .toast-card {
          pointer-events: auto;
          background: rgba(18, 21, 30, 0.95);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 12px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6), 0 0 15px rgba(255, 30, 39, 0.2);
          color: #fff;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .toast-icon {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .toast-message {
          flex: 1;
          line-height: 1.35;
        }
        .toast-close {
          background: none;
          color: #94a3b8;
          padding: 2px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          transition: color 0.2s;
        }
        .toast-close:hover {
          color: #fff;
        }
        @media (max-width: 480px) {
          .toast-container {
            bottom: 16px;
            right: 16px;
            width: calc(100% - 32px);
          }
        }
      `}</style>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
