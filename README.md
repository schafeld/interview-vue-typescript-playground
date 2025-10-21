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

Suggested by [Gemini](https://gemini.google.com/app/93b4c8c31996ad31)

Coding Challenge: Instrumented Component with A/B Test Logic
Time Limit: 25 Minutes (5 minutes for setup/reading, 15 minutes for coding, 5 minutes for review/explanation)

The Scenario
You are working on a product page that uses a new Vue.js component for displaying an "Add to Cart" button. You've been tasked with two things:

Instrumenting a click event on the button with an analytics tracker.

Implementing simple logic to decide which version of the button is shown for an A/B test.

The Setup (Provided Code)
You are given a minimal Vue 3 component written in TypeScript ...

(see first commit or Gemini task description)
