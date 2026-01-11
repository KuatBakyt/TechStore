<template>
  <form @submit.prevent="onSubmit">
    <input v-model="product.name" placeholder="Название" required />
    <input v-model="product.price" type="number" placeholder="Цена" required />
    <input v-model="product.category" placeholder="Категория" required />
    <textarea v-model="product.description" placeholder="Описание"></textarea>
    <button type="submit">Добавить</button>
  </form>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { Product } from '../types/types';


const product = ref<Product>({
  id: 0,
  name: '',
  description: '',
  price: 0,
  category: '',
  image: ''
});

const emit = defineEmits(['save']);

function onSubmit() {
  emit('save', { ...product.value });
  product.value = { id: 0, name: '', description: '', price: 0, category: '', image: '' };
}
</script>