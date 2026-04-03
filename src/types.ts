export type Category = 'All' | 'Wedding' | 'Event' | 'Portrait' | 'Editorial';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Category;
  imageUrl: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  priceHint: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
  slug: string;
}
