import { mockOrders } from '@/assets/data/users';
import { generateOrderId, getDeliveryDate } from '@/utils/formatters';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const orderService = {
  async getOrders(userId) {
    await delay(400);
    return mockOrders.filter((o) => o.userId === userId);
  },

  async getOrderById(orderId) {
    await delay(200);
    const order = mockOrders.find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found');
    return order;
  },

  async createOrder(orderData) {
    await delay(600);
    return {
      ...orderData,
      id: generateOrderId(),
      status: 'Processing',
      date: new Date().toISOString().split('T')[0],
      deliveryDate: getDeliveryDate(4),
    };
  },

  async getAllOrders() {
    await delay(400);
    return mockOrders;
  },
};
