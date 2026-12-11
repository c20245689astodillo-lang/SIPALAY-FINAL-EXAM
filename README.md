# Sipalay Coastal Heritage Guide

A single-page Astro guide to the coastal landmarks and local celebrations of Sipalay City, Negros Occidental. Use the sticky navigation to scroll between the home, landmarks, festivals, and visit-planning sections.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Getting started

```sh
npm install
npm run dev
```

The development server starts in background mode at `http://localhost:4321`.

Manage it with:

```sh
npx astro dev status
npx astro dev logs
npx astro dev stop
```

## Page sections

- `#top` — Home
- `#landmarks` — Punta Ballo, Tinagong Dagat, Campomanes Bay, and copper mining heritage
- `#festivals` — Pasaway Festival and Handuraw
- `#visit` — Visit planning notes

## Stack and design tokens

- Astro with native in-page anchor navigation
- Tailwind CSS v4 through `@tailwindcss/vite`
- The palette is defined with Tailwind's `@theme` in `src/styles/global.css`; light and `.dark` semantic tokens are defined there too.

Build the static site with `npm run build`.
