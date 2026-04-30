import React from 'react';
import '../styles/skeleton.css';

export const ProductCardSkeleton = () => (
  <div className="product-card-skeleton">
    <div className="skeleton-image"></div>
    <div className="skeleton-content">
      <div className="skeleton-line"></div>
      <div className="skeleton-line short"></div>
      <div className="skeleton-line short"></div>
      <div className="skeleton-actions">
        <div className="skeleton-button"></div>
        <div className="skeleton-button small"></div>
      </div>
    </div>
  </div>
);

const SkeletonLoader = ({ count = 12 }) => (
  <div className="skeleton-grid">
    {[...Array(count)].map((_, i) => (
      <ProductCardSkeleton key={i} />
    ))}
  </div>
);

export default SkeletonLoader;
