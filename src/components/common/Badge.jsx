import React from 'react';

export const Badge = ({ text }) => {
  if (!text) return null;

  const t = text.toUpperCase();
  let className = 'badge badge-pill';

  if (t.includes('BESTSELLER')) {
    className = 'badge badge-bestseller';
  } else if (t.includes('NEW') || t.includes('HOT')) {
    className = 'badge badge-new';
  } else if (t.includes('SALE') || t.includes('OFF')) {
    className = 'badge badge-sale';
  } else if (t.includes('LIMITED')) {
    className = 'badge badge-limited';
  }

  return <span className={className}>{text}</span>;
};
