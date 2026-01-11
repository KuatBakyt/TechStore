<template>
  <div>
    <h1>Админка: управление товарами</h1>
    <button @click="addVisible = true">➕ Добавить товар</button>

    <AdminTable
      :products="products"
      @update="openEdit"
      @delete="deleteProduct"
    />

    <AddProductModal
      :visible="addVisible"
      @save="addProduct"
      @close="addVisible = false"
    />

    <EditProductModal
      :product="selectedProduct"
      :visible="editVisible"
      @save="updateProduct"
      @close="editVisible = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useProductStore } from '../store';
import AdminTable from '../components/AdminTable.vue';
import EditProductModal from '../components/EditModalProduct.vue';
import AddProductModal from '../components/AddProductModal.vue';
import type { Product } from '../types/types';

const store = useProductStore();
const { products, addProduct, updateProduct, deleteProduct } = store;

const selectedProduct = ref<Product | null>(null);
const editVisible = ref(false);
const addVisible = ref(false);

function openEdit(product: Product) {
  selectedProduct.value = product;
  editVisible.value = true;
}
</script>