import { products, getProductById, getProductBySlug, getProductsByCategory, searchProducts as searchData } from '@/assets/data/products';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const productService = {
  async getAll() {
    await delay(300);
    return products;
  },

  async getById(id) {
    await delay(200);
    const product = getProductById(id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  async getBySlug(slug) {
    await delay(200);
    const product = getProductBySlug(slug);
    if (!product) throw new Error('Product not found');
    return product;
  },

  async getByCategory(category) {
    await delay(300);
    return getProductsByCategory(category);
  },

  async search(query) {
    await delay(200);
    return searchData(query);
  },

  async getSimilar(productId, count = 6) {
    await delay(300);
    const product = getProductById(productId);
    if (!product) return [];
    const similar = products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, count);
    if (similar.length < count) {
      const more = products.filter((p) => p.id !== product.id && !similar.includes(p)).slice(0, count - similar.length);
      return [...similar, ...more];
    }
    return similar;
  },
};
