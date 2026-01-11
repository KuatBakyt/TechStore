<template>
  <div class="app">
    <header class="app-header">
      <div class="container header-inner">
        <router-link to="/" class="brand">TechStore</router-link>
        <nav class="nav">
          <router-link to="/" class="nav-link">Каталог</router-link>
          <router-link to="/admin" class="nav-link">Админка</router-link>
           <router-link to="/cart">Корзина ({{ cart.totalCount }})</router-link>
           <router-link to="/admin/orders">Заказы</router-link>
        </nav>
      </div>
    </header>

    <main class="app-main">
      <div class="container">
        <router-view />
      </div>
    </main>

    <footer class="app-footer">
      <div class="container">
        <small>© {{ year }} TechStore — минимализм, скорость и чистота кода</small>
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useCartStore } from './store/cart';

const cart = useCartStore();
const year = computed(() => new Date().getFullYear());
</script>

<style scoped>
.app-header {
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}
.brand {
  font-weight: 700;
  font-size: 18px;
  color: #111827;
  text-decoration: none;
}
.nav {
  display: flex;
  gap: 16px;
}
.nav-link {
  color: #374151;
  text-decoration: none;
}
.nav-link.router-link-active {
  color: #111827;
  font-weight: 600;
}
.app-main {
  padding: 24px 0;
  min-height: calc(100vh - 64px - 56px);
}
.app-footer {
  border-top: 1px solid #e5e7eb;
  background: #fafafa;
  height: 56px;
  display: flex;
  align-items: center;
}
.container {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 16px;
}
</style>
