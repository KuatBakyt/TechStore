<template>
  <table>
    <thead>
      <tr>
        <th>Название</th>
        <th>Цена</th>
        <th>Категория</th>
        <th>Действия</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="p in products" :key="p.id">
        <td>{{ p.name }}</td>
        <td>{{ p.price }}</td>
        <td>{{ p.category }}</td>
        <td>
          <button @click="$emit('update', p)">Редактировать</button>
          <button @click="$emit('delete', p.id)">Удалить</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script lang="ts" setup>
import type { Product } from '../types/types';

defineProps<{ products: Product[] }>();
defineEmits(['update', 'delete']);
</script>