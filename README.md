# dil-ui Showcase (Astro 5 + React 19)

Standalone external consumer and interactive documentation site for [`dil-ui`](https://www.npmjs.com/package/dil-ui) (`^1.2.0`), built with **Astro 5**, **React 19 islands**, and **Tailwind CSS v4**.

## Routes & Features

- **`/` (Live Showcase Overview):** Interactive tour of `dil-ui@1.2.0` across all **6 built-in presets** (`editorial`, `minimal`, `nordic`, `neobrutalism`, `glassmorphism`, `retroterminal`), color modes (`system`, `light`, `dark`), and **bilingual `EN` / `ID` UI switching** persisted in `localStorage`.
- **`/components` (Complete Component Directory):** Searchable, category-filterable directory covering all **49 exported `dil-ui@1.2.0` components** across 7 categories (`Actions`, `Data Display`, `Data Entry`, `Feedback`, `Forms`, `Navigation & Overlays`, `Effects`), including `SurfaceOverlay`, `RichText`, `RichTextEditor`, and all 8 hardened data-entry pickers.
- **`/components/[slug]` (Per-Component API Docs & Playground):** 49 static Astro routes featuring live interactive prop controls, auto-updating copyable TSX snippets, typed prop tables built with `dil-ui` `Table`, accessibility notes, and shared `localStorage` theme & language persistence.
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
