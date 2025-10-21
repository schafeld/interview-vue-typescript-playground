<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import ProductBanner from './components/ProductBanner.vue'

</script>

<template>
  <div>
    <h1>Vue 3 + TypeScript</h1>
    <ProductBanner variant="A" :productId="123" />
    <!-- <ProductBanner variant="B" :productId="332211" /> -->
    <HelloWorld />
  </div>
</template>

<style scoped>
h1 {
  color: #42b883;
}
</style>
