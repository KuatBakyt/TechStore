<template>
  <div>
    <h1>Корзина</h1>
    <div v-if="cart.items.length === 0">
      <p>Корзина пуста</p>
    </div>
    <div v-else>
      <div v-for="item in cart.items" :key="item.product.id" class="cart-item">
        <h3>{{ item.product.name }}</h3>
        <p>Цена: {{ item.product.price }} $</p>
        <input type="number" v-model.number="item.quantity" min="1"
               @change="cart.changeQuantity(item.product.id, item.quantity)" />
        <button @click="cart.removeFromCart(item.product.id)">Удалить</button>
      </div>
      <hr />
      <p><strong>Итого: {{ cart.totalPrice }} $</strong></p>
      <button @click="cart.clearCart">Очистить корзину</button>

        <form @submit.prevent="makeOrder">
        <input v-model="customer" placeholder="Ваше имя" required />
        <input v-model="phone" placeholder="Телефон" required />
        <input v-model="address" placeholder="Адрес доставки" required />
        <button type="submit">Оформить заказ</button>
      </form>

    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useCartStore } from '../store/cart';
import { useOrderStore } from '../store/orders';

const cart = useCartStore();
const orders = useOrderStore();

const customer = ref('');
const phone = ref('');
const address = ref('');


function makeOrder() {
  orders.addOrder({
    items: cart.items.map(i => ({ ...i.product, quantity: i.quantity })),
    customer: customer.value,
    phone: phone.value,
    address: address.value
  });
  cart.clearCart();
  customer.value = '';
  phone.value = '';
  address.value = '';
  alert('Заказ оформлен!');
}


</script>
