import React from 'react';
import { ProductCard } from './ProductCard';

export const ProductGrid = ({ products = [], emptyMessage = 'No products found.' }) => {
  if (!products || products.length === 0) {
    return (
      <div className="empty-grid-state">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
