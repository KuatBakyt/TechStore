import type { Product } from "../types/types";

let products: Product[] = [
  { id: 1, name: 'Ноутбук Lenovo', description: 'Игровой', price: 1200, category: 'Laptop', image: 'lenovo.jpg' },
  { id: 2, name: 'Телефон Samsung', description: 'Galaxy S', price: 800, category: 'Phone', image: 'samsung.jpg' }
];

export default {
  async getProducts(): Promise<Product[]> {
    return Promise.resolve(products);
  },
  async addProduct(product: Product): Promise<Product> {
    product.id = Date.now();
    products.push(product);
    return Promise.resolve(product);
  },
  async updateProduct(product: Product): Promise<void> {
    const idx = products.findIndex(p => p.id === product.id);
    if (idx !== -1) products[idx] = product;
    return Promise.resolve();
  },
  async deleteProduct(id: number): Promise<void> {
    products = products.filter(p => p.id !== id);
    return Promise.resolve();
  }
};