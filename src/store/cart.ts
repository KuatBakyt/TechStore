import { defineStore } from 'pinia';
import type { Product } from '../types/types';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as { product: Product; quantity: number }[],
  }),
  getters: {
    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    totalCount: (state) =>
      state.items.reduce((sum, item) => sum + item.quantity, 0),
  },
  actions: {
    addToCart(product: Product) {
      const existing = this.items.find(i => i.product.id === product.id);
      if (existing) {
        existing.quantity++;
      } else {
        this.items.push({ product, quantity: 1 });
      }
    },
    removeFromCart(id: number) {
      this.items = this.items.filter(i => i.product.id !== id);
    },
    clearCart() {
      this.items = [];
    },
    changeQuantity(id: number, qty: number) {
      const item = this.items.find(i => i.product.id === id);
      if (item) item.quantity = qty;
    }
  }
});
