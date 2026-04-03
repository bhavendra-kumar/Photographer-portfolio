import { PortfolioItem, Service, Testimonial, BlogPost } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Royal Rajasthan Wedding',
    category: 'Wedding',
    imageUrl: 'https://picsum.photos/seed/indian-wedding-bride/800/1000',
    description: 'A grand celebration of love in the heart of Jaipur.'
  },
  {
    id: '2',
    title: 'Corporate Gala 2024',
    category: 'Event',
    imageUrl: 'https://picsum.photos/seed/mumbai-event/800/600',
    description: 'Capturing the dynamic energy of corporate excellence.'
  },
  {
    id: '3',
    title: 'Soulful Portraits',
    category: 'Portrait',
    imageUrl: 'https://picsum.photos/seed/indian-man-portrait/800/1200',
    description: 'Revealing the essence of the human spirit.'
  },
  {
    id: '4',
    title: 'Vogue Editorial',
    category: 'Editorial',
    imageUrl: 'https://picsum.photos/seed/indian-fashion/800/1000',
    description: 'High-fashion storytelling through the lens.'
  },
  {
    id: '5',
    title: 'South Indian Tradition',
    category: 'Wedding',
    imageUrl: 'https://picsum.photos/seed/south-indian-wedding/800/800',
    description: 'Vibrant colors and timeless rituals.'
  },
  {
    id: '6',
    title: 'Urban Nightlife',
    category: 'Event',
    imageUrl: 'https://picsum.photos/seed/delhi-night/800/1000',
    description: 'The pulse of the city after dark.'
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Wedding Cinematography',
    description: 'Cinematic storytelling of your most precious day with high-end equipment and emotional depth.',
    priceHint: 'Starting from ₹1,50,000',
    icon: 'Camera'
  },
  {
    id: '2',
    title: 'Portrait Sessions',
    description: 'Professional portrait photography for individuals, families, and corporate branding.',
    priceHint: 'Starting from ₹25,000',
    icon: 'User'
  },
  {
    id: '3',
    title: 'Event Coverage',
    description: 'Comprehensive coverage of corporate events, concerts, and private celebrations.',
    priceHint: 'Starting from ₹50,000',
    icon: 'Calendar'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Priya & Rahul',
    role: 'Wedding Clients',
    content: 'Shivam captured our wedding so beautifully. Every time we look at the photos, we relive those moments. His eye for detail is unmatched.',
    avatar: 'https://picsum.photos/seed/avatar1/100/100'
  },
  {
    id: '2',
    name: 'Vikram Singh',
    role: 'CEO, TechCorp',
    content: 'The corporate portraits Shivam delivered were exactly what we needed for our rebranding. Professional, efficient, and high-quality.',
    avatar: 'https://picsum.photos/seed/avatar2/100/100'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Indian Wedding Photography',
    excerpt: 'Discover the secrets behind capturing the vibrant emotions of a traditional Indian wedding.',
    date: 'March 15, 2024',
    imageUrl: 'https://picsum.photos/seed/indian-wedding-culture/800/500',
    slug: 'art-of-indian-wedding'
  },
  {
    id: '2',
    title: 'Choosing the Perfect Location',
    excerpt: 'A guide to selecting the best backdrops for your pre-wedding shoot in India.',
    date: 'February 28, 2024',
    imageUrl: 'https://picsum.photos/seed/indian-palace/800/500',
    slug: 'perfect-location-guide'
  }
];
