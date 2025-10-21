<script lang="ts" setup>
import { ref } from "vue";
import { trackEvent } from "../utils/tracking";

const productId = ref("12345");

// function to handle Add to Cart click. With debouncing.
let lastClick = 0;

const onAddToCart = () => {
    const now = Date.now();
    if (now - lastClick < 1000) {
        console.log("Click ignored due to debounce"); // for debugging
        return; // ignore clicks within 1 second
    }
    lastClick = now;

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

