<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import AddToCartButton from './components/AddToCartButton.vue';

</script>

<template>
  <div>
    <h1>Vue 3 + TypeScript</h1>
    <HelloWorld />
  </div>

  <div class="test-area">
    <AddToCartButton />
  </div>
</template>

<style scoped>
h1 {
  color: #42b883;
}
</style>
