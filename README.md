# dil-ui Showcase (Astro 5 + React 19)

Standalone external consumer and interactive documentation site for [`dil-ui`](https://www.npmjs.com/package/dil-ui) (`^1.0.0`), built with **Astro 5**, **React 19 islands**, and **Tailwind CSS v4**.

## Routes & Features

- **`/` (Live Showcase Overview):** Interactive tour of `dil-ui@1.0.0` across all 4 built-in presets (`editorial`, `neobrutalism`, `glassmorphism`, `retroterminal`) and color modes (`system`, `light`, `dark`), including live token swatches, nested `<ThemeScope>`, forms, themed portals (`Dialog`, `Popover`, `Tooltip`), `MediaCarousel`, `Terminal`, and `Typewriter`.
- **`/components` (Component Directory):** Searchable, category-filterable directory of 20 core `dil-ui` components.
- **`/components/[slug]` (Per-Component API Docs & Playground):** Static Astro route for each component featuring live interactive prop controls, auto-updating copyable TSX snippets, typed prop tables built with `dil-ui` `Table`, accessibility notes, and shared `localStorage` theme persistence.
- **`/isolation` (CSS Isolation Proof):** Verifies that importing `dil-ui/styles.css` (`:where(.dil-ui-scope)`) preserves native Astro host HTML and scoped CSS outside `ThemeProvider`.
- **`/llms.txt` (AI Agent Reference):** Concise machine-readable API summary of components, props, presets, and `--dil-*` tokens.

## Scripts

```bash
npm install
npm run dev      # Local Astro dev server
npm run check    # Astro + TypeScript strict typecheck
npm test         # Node unit tests (presets, terminal commands, component docs & snippet generation)
npm run build    # Static production build to dist/
npm run preview  # Preview dist/
```
