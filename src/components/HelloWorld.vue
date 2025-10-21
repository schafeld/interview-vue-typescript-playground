<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

const increment = () => {
  count.value++
}
</script>

<template>
  <div class="hello-world">
    <h2>Hello World!</h2>
    <p>This is a Vue 3 component using the Composition API with TypeScript.</p>
    <div class="counter">
      <button @click="increment">Count is: {{ count }}</button>
    </div>
  </div>
</template>

<style scoped>
.hello-world {
  padding: 2rem;
}

h2 {
  color: #42b883;
  margin-bottom: 1rem;
}

.counter {
  margin-top: 1rem;
}
</style>
