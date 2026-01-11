<template>
  <div v-if="visible" class="modal">
    <div class="modal-content">
      <h2>Редактировать товар</h2>
      <form @submit.prevent="onSubmit">
        <input v-model="localProduct !.name" placeholder="Название" required />
        <input v-model="localProduct !.price" type="number" placeholder="Цена" required />
        <input v-model="localProduct !.category" placeholder="Категория" required />
        <textarea v-model="localProduct !.description" placeholder="Описание"></textarea>
        <div class="actions">
          <button type="submit">Сохранить</button>
          <button type="button" @click="close">Отмена</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';
import type { Product } from '../types/types';


const props = defineProps<{ product: Product | null; visible: boolean }>();
const emit = defineEmits(['save', 'close']);

const localProduct = ref<Product | null>(null);

watch(() => props.product, (newVal) => {
  localProduct.value = newVal ? { ...newVal } : null;
}, { immediate: true });

function onSubmit() {
  if (localProduct.value) emit('save', localProduct.value);
  close()
}

function close() {
  emit('close');
}
</script>