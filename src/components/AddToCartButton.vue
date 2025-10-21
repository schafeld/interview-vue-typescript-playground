<script lang="ts" setup>
import { ref } from "vue";
import { trackEvent } from "@/utils/tracking";

const productId = ref("12345");

// TODO: implement function to handle Add to Cart click
</script>

<template>
  <button @click="onAddToCart">Add to Cart</button>
</template>

