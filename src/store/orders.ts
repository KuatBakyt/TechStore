import { defineStore } from 'pinia';
import type { Product } from '../types/types';

export const useOrderStore = defineStore('orders', {
  state: () => ({
    orders: [] as { id: number; items: Product[]; customer: string; phone: string; address: string }[],
  }),
  actions: {
    addOrder(order: { items: Product[]; customer: string; phone: string; address: string }) {
      this.orders.push({ id: Date.now(), ...order });
    }
  }
});
