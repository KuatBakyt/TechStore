<template>
  <div>
    <h1>Заказы</h1>

    <div v-if="orders.orders.length === 0">
      <p>Заказов пока нет</p>
    </div>

    <table v-else class="orders-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Клиент</th>
          <th>Телефон</th>
          <th>Адрес</th>
          <th>Товары</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders.orders" :key="order.id">
          <td>{{ order.id }}</td>
          <td>{{ order.customer }}</td>
          <td>{{ order.phone }}</td>
          <td>{{ order.address }}</td>
          <td>
            <ul>
              <li v-for="item in order.items" :key="item.id">
                {{ item.name }} — {{ item.price }} $ × {{ item.quantity || 1 }}
              </li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts" setup>
import { useOrderStore } from '../store/orders';

const orders = useOrderStore();
</script>
