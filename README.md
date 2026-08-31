# Sinners — Sinfully Delicious

Landing page for Sinners, caffeinated gummies. Vite + React + TypeScript + Tailwind CSS v4, with a scroll-driven WebGL gummy bear (react-three-fiber) and Motion for the rest of the page's animation.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Stack

- **React 19 + TypeScript**, bundled with Vite
- **Tailwind CSS v4** for styling, tokens defined in `src/index.css`
- **Motion** (`motion/react`) for scroll reveals and the mobile nav transition
- **three.js / @react-three/fiber** for the hero's rotating gummy bear, lazy-loaded so it doesn't block first paint
- **@phosphor-icons/react** for icons

## Structure

- `src/components/brand` — logo, mascot mark, and small decorative candy shapes
- `src/components/three` — the WebGL gummy bear and its scroll-linked rotation/color
- `src/components/sections` — page sections (hero, ingredients, benefits, brand world, flavors, testimonials, CTA)
- `src/lib/content.ts` — copy and data for ingredients, benefits, flavors, and testimonials
