# dil-ui Showcase (Astro 5 + React 19)

Standalone external consumer and interactive documentation site for [`dil-ui`](https://www.npmjs.com/package/dil-ui) (`1.0.0`), built with **Astro 5**, **React 19 islands**, and **Tailwind CSS v4**.

## Purpose

1. Serves as the **second independent framework consumer** (alongside the Next.js 16 portfolio) required before freezing `dil-ui`'s public APIs for `1.0.0`.
2. Verifies SSR token rendering, partial hydration (`client:load` & `client:visible`), scoped `dil-ui/styles.css` isolation, portal theme inheritance (`Dialog`, `Popover`, `Tooltip`), and all 4 built-in presets (`editorial`, `neobrutalism`, `glassmorphism`, `retroterminal`).

## Scripts

```bash
npm install
npm run dev      # Local Astro dev server
npm run check    # Astro + TypeScript strict typecheck
npm test         # Node unit tests
npm run build    # Static production build to dist/
npm run preview  # Preview dist/
```
