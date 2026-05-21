# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Intranet mockup built with Astro 6 (minimal template) + React 19 islands, strict TypeScript.

## Commands

```bash
npm run dev        # dev server at http://localhost:4321
npm run build      # production build → dist/
npm run preview    # preview the production build
npx astro check    # TypeScript / Astro type-check
```

## Architecture

Pages live in `src/pages/` as `.astro` files — each file maps directly to a URL route.

React components (`.tsx`) are used as **islands**: add `client:load`, `client:idle`, or `client:visible` to hydrate them in the browser. Static `.astro` components ship zero JS.

`astro.config.mjs` registers the React integration. `tsconfig.json` extends `astro/tsconfigs/strict` with `react-jsx` support.

Public static assets go in `public/` and are served at the root path as-is.
