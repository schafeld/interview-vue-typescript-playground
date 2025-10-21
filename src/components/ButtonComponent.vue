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

// 1. Define Props (using TypeScript interface for a senior-level standard)
interface Props {
  variant: 'control' | 'test'; // union of allowed variants
}

const props = defineProps<Props>();

// 2. A/B Test Logic (Computed Properties)
const buttonText = computed(() => {
    return props.variant === 'control' ? 'Buy Now' : 'Add To Basket';
});

const buttonClass = computed(() => {
    return props.variant === 'control' ? 'btn-primary' : 'btn-secondary';
});

// 3. Tracking Implementation (Event Handler)
const handleClick = () => {
    const product_id = 'P_42_XYZ'; // hardcoded for this test

    // Ensure the tracker exists before calling it
    if (window.analyticsTracker) {
        window.analyticsTracker.trackEvent('button_click', {
            variant: props.variant,
            product_id: product_id,
        });
    }
};
</script>