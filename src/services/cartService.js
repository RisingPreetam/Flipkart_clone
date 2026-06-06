const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const cartService = {
  async getCart() {
    await delay(100);
    try {
      return JSON.parse(localStorage.getItem('cart') || '[]');
    } catch {
      return [];
    }
  },

  async saveCart(items) {
    await delay(100);
    localStorage.setItem('cart', JSON.stringify(items));
    return items;
  },
};
