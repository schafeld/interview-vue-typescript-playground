# interview-vue-typescript-playground

Playground for exercising for code interviews with Vue and Typescript.

## Tech Stack

- Vue 3 with Composition API
- TypeScript
- Vite (build tool)

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
.
├── src/
│   ├── components/
│   │   └── HelloWorld.vue    # Example component with Composition API
│   ├── App.vue                # Root component
│   ├── main.ts                # Application entry point
│   └── style.css              # Global styles
├── index.html                 # HTML entry point
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Project dependencies
```

## Exercise in this Branch

Suggested by [ChatGPT](https://chatgpt.com/c/68f766de-9ee8-832e-9927-a524b0a7e8e9)

### Option 1: Instrument a Component with Tracking (Frontend-Focused)

#### Goal

Add a tracking event to a Vue.js component that sends user interaction data to a mock analytics endpoint.

#### Prompt

You are working on an e-commerce web app. When a user clicks the “Add to Cart” button, you should send an analytics event containing:

- The product ID
- The current page URL
- The timestamp

The tracking should be implemented using a provided helper function trackEvent(eventName: string, payload: Record<string, any>), which sends data to your analytics service.

#### Task

- Complete the Vue.js component below by:
  - Adding the event handler for the click.
  - Calling trackEvent with the appropriate payload.
  - Ensuring TypeScript types are used.

```ts
<script lang="ts" setup>
import { ref } from "vue";
import { trackEvent } from "@/utils/tracking";

const productId = ref("12345");

// TODO: implement function to handle Add to Cart click
</script>

<template>
  <button @click="onAddToCart">Add to Cart</button>
</template>
```

Bonus (if time allows):

- Debounce multiple clicks within 1 second.
- Ensure the code can easily be reused for other events (e.g., “View Product”, “Remove from Cart”).

Evaluation Focus

- TypeScript correctness
- Clean and reusable code
- Understanding of event tracking concepts
- Use of Vue 3 Composition API
