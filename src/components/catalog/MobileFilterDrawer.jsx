import React from 'react';
import { X, Check } from 'lucide-react';
import { FilterSidebar } from './FilterSidebar';

export const MobileFilterDrawer = ({
  isOpen,
  onClose,
  filters,
  setFilters,
  resetFilters,
  resultCount = 0
}) => {
  if (!isOpen) return null;

  return (
    <div className="mobile-filter-backdrop" onClick={onClose}>
      <div className="mobile-filter-sheet" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="mobile-filter-header">
          <h3>Filters & Refinements</h3>
          <button onClick={onClose} className="mobile-filter-close" aria-label="Close filters">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Filters */}
        <div className="mobile-filter-content">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            resetFilters={resetFilters}
          />
        </div>

        {/* Bottom Sticky Action Bar */}
        <div className="mobile-filter-footer">
          <button onClick={resetFilters} className="btn btn-secondary btn-clear-mob">
            Clear All
          </button>
          <button onClick={onClose} className="btn btn-primary btn-apply-mob">
            <Check size={18} /> Apply ({resultCount} Products)
          </button>
        </div>
      </div>

      <style>{`
        .mobile-filter-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(4, 5, 8, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          justify-content: flex-end;
        }
        .mobile-filter-sheet {
          width: 100%;
          max-width: 360px;
          height: 100%;
          background: #0d0f17;
          border-left: 1px solid var(--border-medium);
          display: flex;
          flex-direction: column;
          animation: slideSheet 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes slideSheet {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .mobile-filter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 20px;
          border-bottom: 1px solid var(--border-subtle);
          background: #131622;
        }
        .mobile-filter-header h3 {
          font-size: 1.15rem;
          color: #fff;
        }
        .mobile-filter-close {
          background: none;
          color: #94a3b8;
          padding: 4px;
        }
        .mobile-filter-content {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
        }
        .mobile-filter-footer {
          display: flex;
          gap: 12px;
          padding: 16px 20px;
          border-top: 1px solid var(--border-subtle);
          background: #131622;
        }
        .btn-clear-mob {
          flex: 1;
          padding: 12px;
          font-size: 0.9rem;
        }
        .btn-apply-mob {
          flex: 2;
          padding: 12px;
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
};
