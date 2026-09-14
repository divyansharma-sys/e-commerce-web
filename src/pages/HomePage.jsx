import React, { useEffect } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { CategorySection } from '../components/home/CategorySection';
import { FlashDeals } from '../components/home/FlashDeals';
import { BestSellers } from '../components/home/BestSellers';
import { TrendingSection } from '../components/home/TrendingSection';
import { BrandFeatures } from '../components/home/BrandFeatures';
import { ReviewCarousel } from '../components/home/ReviewCarousel';

export const HomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="home-page-root">
      {/* 1. Animated Video Hero Section */}
      <HeroSection />

      {/* 2. 9 Category Section */}
      <CategorySection />

      {/* 3. Limited-Time Flash Deals with Working Countdown */}
      <FlashDeals />

      {/* 4. Large Bestsellers Section with Tabs */}
      <BestSellers />

      {/* 5. Trending Section with 3D Product Visualizer */}
      <TrendingSection />

      {/* 6. Brand Benefits & Technology Pillars */}
      <BrandFeatures />

      {/* 7. Customer Testimonials Carousel */}
      <ReviewCarousel />
    </div>
  );
};
