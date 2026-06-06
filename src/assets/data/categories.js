export const categories = [
  { id: 1, name: 'Mobiles', slug: 'mobiles', icon: '📱', image: 'https://picsum.photos/seed/mobile/200/200' },
  { id: 2, name: 'Electronics', slug: 'electronics', icon: '💻', image: 'https://picsum.photos/seed/electronics/200/200' },
  { id: 3, name: 'Fashion', slug: 'fashion', icon: '👕', image: 'https://picsum.photos/seed/fashion/200/200' },
  { id: 4, name: 'Home & Furniture', slug: 'home-furniture', icon: '🏠', image: 'https://picsum.photos/seed/furniture/200/200' },
  { id: 5, name: 'Appliances', slug: 'appliances', icon: '🔌', image: 'https://picsum.photos/seed/appliance/200/200' },
  { id: 6, name: 'Beauty & Health', slug: 'beauty-health', icon: '💄', image: 'https://picsum.photos/seed/beauty/200/200' },
  { id: 7, name: 'Grocery', slug: 'grocery', icon: '🛒', image: 'https://picsum.photos/seed/grocery/200/200' },
  { id: 8, name: 'Sports & Toys', slug: 'sports-toys', icon: '⚽', image: 'https://picsum.photos/seed/sports/200/200' },
];

export const getCategoryBySlug = (slug) => categories.find((c) => c.slug === slug);
