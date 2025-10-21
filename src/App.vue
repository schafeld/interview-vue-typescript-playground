<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'
import ButtonComponent from './components/ButtonComponent.vue'

</script>

<template>
  <div>
    <h1>Vue 3 + TypeScript</h1>

    <HelloWorld />
  </div>

  <div class="test-area">
    <!-- Control Variant -->
    <ButtonComponent variant="control" />
    <!-- Test Variant
    <ButtonComponent variant="test" /> -->
  </div>
</template>

<style scoped>
h1 {
  color: #42b883;
}
</style>
