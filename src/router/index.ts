import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import Admin from '../pages/Admin.vue';
import Cart from '../pages/Cart.vue';
import AdminOrders from '../pages/AdminOrders.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/admin', name: 'Admin', component: Admin },
  { path: '/cart', name: 'Cart', component: Cart },
  { path: '/admin/orders', name: 'AdminOrders', component: AdminOrders },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
