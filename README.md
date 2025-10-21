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

Suggested by [Perplexity](https://www.perplexity.ai/search/how-might-a-coding-challenge-2-gAtY_j0XQOC7qytu97tcPQ)

Task 1 (Frontend: Vue 3 + TypeScript)
Estimated time: 15 minutes

Implement a Vue 3 component called `ProductBanner.vue` that:

- Accepts two props:

  - `variant` (string — e.g., "A" or "B")

  - `productId` (number)

- Displays a banner text like:
  `"You are seeing product variant A"`

- When the user clicks the banner, it should:

  - Log the click event to the console

  - Call a provided tracking utility to send the event

```ts
trackEvent('banner_click', { variant, productId })
````

Bonus (if time allows):
Implement A/B variant rendering by conditionally showing different texts based on the variant.
