import { DELIVERY_CHARGE, FREE_DELIVERY_THRESHOLD } from './constants';

export const calculateCartTotal = (items) => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

export const calculateCartMRP = (items) => {
  return items.reduce((sum, item) => sum + item.mrp * item.quantity, 0);
};

export const calculateDiscount = (items) => {
  return calculateCartMRP(items) - calculateCartTotal(items);
};

export const calculateDeliveryCharge = (items) => {
  const total = calculateCartTotal(items);
  const hasFreeDelivery = items.some((item) => item.freeDelivery);
  if (hasFreeDelivery || total >= FREE_DELIVERY_THRESHOLD) return 0;
  return DELIVERY_CHARGE;
};

export const calculateFinalTotal = (items) => {
  return calculateCartTotal(items) + calculateDeliveryCharge(items);
};

export const debounce = (func, wait = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const getRandomItems = (arr, count) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const groupBy = (arr, key) => {
  return arr.reduce((acc, item) => {
    const group = item[key];
    acc[group] = acc[group] || [];
    acc[group].push(item);
    return acc;
  }, {});
};

export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort((a, b) => b.id - a.id);
    case 'discount':
      return sorted.sort((a, b) => b.discount - a.discount);
    default:
      return sorted;
  }
};

export const filterProducts = (products, filters) => {
  let filtered = [...products];

  if (filters.category && filters.category.length > 0) {
    filtered = filtered.filter((p) => filters.category.includes(p.category));
  }

  if (filters.brand && filters.brand.length > 0) {
    filtered = filtered.filter((p) => filters.brand.includes(p.brand));
  }

  if (filters.priceRange) {
    filtered = filtered.filter(
      (p) => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
    );
  }

  if (filters.rating) {
    filtered = filtered.filter((p) => p.rating >= filters.rating);
  }

  if (filters.inStock) {
    filtered = filtered.filter((p) => p.inStock);
  }

  return filtered;
};
