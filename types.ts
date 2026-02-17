import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price?: string;
  icon: React.ReactNode;
  image: string;
}

export interface PortfolioItem {
  id: string;
  type: 'video' | 'photo';
  src: string;
  title: string;
  category: string;
}
