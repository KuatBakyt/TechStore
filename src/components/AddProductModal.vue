<template>
  <div v-if="visible" class="modal">
    <div class="modal-content">
      <h2>Добавить товар</h2>
      <form @submit.prevent="onSubmit">
        <input v-model="product.name" placeholder="Название" required />
        <label for="#">Цена:</label>
        <input v-model.number="product.price" type="number"placeholder="Цена"requiredmin="0"step="0.01"inputmode="decimal"/>
        <input v-model="product.category" placeholder="Категория" required />
        <textarea v-model="product.description" placeholder="Описание"></textarea>
        <div class="actions">
          <button type="submit">Добавить</button>
          <button type="button" @click="close">Отмена</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { Product } from '../types/types';

const props = defineProps<{ visible: boolean }>();
const emit = defineEmits(['save', 'close']);

const product = ref<Product>({
  id: 0,
  name: '',
  description: '',
  price: 0,
  category: '',
  image: ''
});

function onSubmit() {
  emit('save', { ...product.value });
  reset();
  close();
}

function close() {
  emit('close');
}

function reset() {
  product.value = { id: 0, name: '', description: '', price: 0, category: '', image: '' };
}
</script>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-content {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  width: 400px;
}
.actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}
</style>