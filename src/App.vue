<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'

import useEventTracker from './composables/useEventTracker.ts';

const tracker = useEventTracker();

const trackPage = () => {
  tracker.track({
    type: 'page_view',
    url: '/home',
    title: 'Home Page'
  });
};

const trackButton = () => {
  tracker.track({
    type: 'button_click',
    buttonId: 'signup-btn',
    buttonText: 'Sign Up'
  });
};

</script>

<template>
  <div>
    <h1>Vue 3 + TypeScript</h1>
    <HelloWorld :onTrackButton="trackButton" />
  </div>
  <div class="test-area">
    <p>Queue: {{ tracker.queueSize }} events</p>
    <button @click="trackPage">Track Page View</button>
    <button @click="trackButton">Track Click</button>
    <button @click="tracker.flush">Flush Now</button>
  </div>
</template>

<style scoped>
h1 {
  color: #42b883;
}
</style>
