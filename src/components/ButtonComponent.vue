// ButtonComponent.vue

<template>
  <button :class="buttonClass" @click="handleClick">
    {{ buttonText }}
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

// Assume this is a simplified, globally available analytics utility
// In a real app, this would be imported from one of your shared npm packages.
declare global {
  interface Window {
    analyticsTracker: {
      trackEvent: (eventName: string, properties: Record<string, any>) => void;
    };
  }
}

// Mock the window.analyticsTracker if it doesn't exist for testing simplicity
if (!window.analyticsTracker) {
    window.analyticsTracker = {
        trackEvent: (eventName, properties) => {
            console.log(`[Analytics Tracking] Event: ${eventName}`, properties);
        }
    };
}

// Props interface
interface Props {
  // A simplified way to simulate an A/B test variant assignment
  // (e.g., this value comes from a server or a cookie)
  variant: 'control' | 'test';
}

// Define props with validation
const props = withDefaults(defineProps<Props>(), {});

// TASK 1: Complete the component logic and event handler
// ... your code here ...

const handleClick = () => {
    // Implement the tracking call here
    // The event name should be 'Product_AddToCart_Click'
    // The properties should include 'variant' and 'product_id'
    const product_id = 'P_42_XYZ'; // hardcoded for this test
    // window.analyticsTracker.trackEvent(...)
}

// This is incomplete - you need to define these based on the 'variant' prop
const buttonText = computed(() => {
    // Implement logic to return 'Buy Now' for 'control' and 'Add To Basket' for 'test'
    return '';
});

const buttonClass = computed(() => {
    // Implement logic to return 'btn-primary' for 'control' and 'btn-secondary' for 'test'
    return '';
});
</script>