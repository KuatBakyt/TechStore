<template>
  <div>
    <h1>Каталог товаров</h1>

    <div v-if="store.loading">Загрузка...</div>

    <div v-else class="products">
      <div v-for="p in store.products" :key="p.id" class="product-card">
        <img v-if="p.image" :src="p.image" alt="product image" class="product-image" />
        <h3>{{ p.name }}</h3>
        <p>{{ p.description }}</p>
        <p><strong>{{ p.price }} $</strong></p>
        <p>Категория: {{ p.category }}</p>
        <button @click="cart.addToCart(p)">В корзину</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue';
import { useCartStore } from '../store/cart';
import { useProductStore } from '../store';

const store = useProductStore();
const cart = useCartStore();

onMounted(() => {
  store.fetchProducts(); 
});
</script>

<style scoped>
.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  text-align: center;
  background: #fff;
}
.product-image {
  max-width: 100%;
  height: 150px;
  object-fit: cover;
  margin-bottom: 8px;
}
button {
  margin-top: 8px;
  padding: 6px 12px;
  background: #0078d4;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #005a9e;
}
</style>

