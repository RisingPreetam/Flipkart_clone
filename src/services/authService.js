// Mock auth service — ready for real API swap
import { users } from '@/assets/data/users';

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const authService = {
  async login(email, password) {
    await delay(800);
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password');
    const { password: _, ...safeUser } = user;
    const token = btoa(JSON.stringify({ userId: user.id, role: user.role, exp: Date.now() + 86400000 }));
    return { user: safeUser, token };
  },

  async register(userData) {
    await delay(800);
    const exists = users.find((u) => u.email === userData.email);
    if (exists) throw new Error('Email already registered');
    const newUser = {
      id: users.length + 1,
      ...userData,
      role: 'user',
      avatar: `https://picsum.photos/seed/user${users.length + 1}/200/200`,
      joinDate: new Date().toISOString().split('T')[0],
      addresses: [],
    };
    const { password: _, ...safeUser } = newUser;
    const token = btoa(JSON.stringify({ userId: newUser.id, role: 'user', exp: Date.now() + 86400000 }));
    return { user: safeUser, token };
  },

  async forgotPassword(email) {
    await delay(800);
    const user = users.find((u) => u.email === email);
    if (!user) throw new Error('Email not found');
    return { message: 'Password reset link sent to your email' };
  },

  async updateProfile(userId, data) {
    await delay(500);
    return { ...data, id: userId };
  },

  getStoredAuth() {
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || 'null');
      return { token, user };
    } catch {
      return { token: null, user: null };
    }
  },
};
