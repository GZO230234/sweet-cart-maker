import React from 'react';
import { HeroCarousel } from '@/components/HeroCarousel';
import { ProductGrid } from '@/components/ProductGrid';

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroCarousel />
      <ProductGrid />
    </div>
  );
};

export default Index;
