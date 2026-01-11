import { defineStore } from 'pinia';
import api from '../api/api';
import type { Product } from '../types/types';


export const useProductStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    loading: false,
  }),
  actions: {
    async fetchProducts() {
      this.loading = true;
      this.products = await api.getProducts();
      this.loading = false;
    },
    async addProduct(product: Product): Promise<Product> {
      const newProduct: Product = { ...product, id: Date.now() };
      this.products.push({ ...newProduct });
      return Promise.resolve({ ...newProduct });
    }
    ,
    async updateProduct(product: Product) {
      await api.updateProduct(product);
      const idx = this.products.findIndex(p => p.id === product.id);
      if (idx !== -1) {
        this.products[idx] = { ...product };
      }
    },
    async deleteProduct(id: number) {
      this.products = this.products.filter(p => p.id !== id);
      try {
        await api.deleteProduct(id);
      } catch (e) {
        console.error('Ошибка удаления', e);
      }
    }
  }
});