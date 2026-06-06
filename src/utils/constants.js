export const APP_NAME = 'Flipkart';
export const APP_TAGLINE = 'Explore Plus';

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const CURRENCY = '₹';

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-low', label: 'Price — Low to High' },
  { value: 'price-high', label: 'Price — High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest First' },
  { value: 'discount', label: 'Discount' },
];

export const DELIVERY_CHARGE = 40;
export const FREE_DELIVERY_THRESHOLD = 500;

export const ORDER_STATUSES = {
  PROCESSING: { label: 'Processing', color: 'bg-yellow-100 text-yellow-800' },
  CONFIRMED: { label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
  'IN TRANSIT': { label: 'In Transit', color: 'bg-purple-100 text-purple-800' },
  'In Transit': { label: 'In Transit', color: 'bg-purple-100 text-purple-800' },
  DELIVERED: { label: 'Delivered', color: 'bg-green-100 text-green-800' },
  Delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800' },
  CANCELLED: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
  Cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
  Processing: { label: 'Processing', color: 'bg-yellow-100 text-yellow-800' },
};

export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '📱', description: 'Pay using any UPI app' },
  { id: 'card', label: 'Credit / Debit Card', icon: '💳', description: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', icon: '🏦', description: 'All major banks supported' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', description: 'Pay when you receive' },
];

export const PRICE_RANGES = [
  { min: 0, max: 500, label: 'Under ₹500' },
  { min: 500, max: 1000, label: '₹500 - ₹1,000' },
  { min: 1000, max: 5000, label: '₹1,000 - ₹5,000' },
  { min: 5000, max: 10000, label: '₹5,000 - ₹10,000' },
  { min: 10000, max: 25000, label: '₹10,000 - ₹25,000' },
  { min: 25000, max: 50000, label: '₹25,000 - ₹50,000' },
  { min: 50000, max: 100000, label: '₹50,000 - ₹1,00,000' },
  { min: 100000, max: Infinity, label: 'Over ₹1,00,000' },
];
