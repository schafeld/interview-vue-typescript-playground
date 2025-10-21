<script lang="ts" setup>
import { ref } from "vue";
import { trackEvent } from "../utils/tracking";

const productId = ref("12345");

// function to handle Add to Cart click
const onAddToCart = () => {
  trackEvent("add_to_cart", {
    productId: productId.value,
    url: window.location.href,
    timestamp: new Date().toISOString(),
  })
}
</script>

<template>
  <button @click="onAddToCart">Add to Cart</button>
</template>

