<template>
    <div class="banner" :class="'variant-' + variant" @click="onClick">
        <p>You are seeing product variant  {{  variant  }}</p>
        <p v-if="variant === 'A'">This is Variant A - control</p>
        <p v-else>This is Variant B - test</p>
    </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue';
import { trackEvent } from '../utils/tracking';

const props = defineProps<{ variant: string; productId: number }>();

const onClick = () => {
    console.log(`Banner clicked for product ${props.productId}, variant ${props.variant}`);
    trackEvent('banner_click', {
    variant: props.variant,
    productId: props.productId,
});
}
</script>

<style scoped>
.banner {
  padding: 20px;
  border: 1px solid #ccc;
  background-color: #f9f9f9;
  cursor: pointer;
  text-align: center;
}
.variant-A {
  background-color: #e0f7FF;
}
.variant-B {
  background-color: #FFe4ec;
}
</style>