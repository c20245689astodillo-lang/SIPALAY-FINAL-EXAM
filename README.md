# Sipalay Coastal Heritage Guide

A multi-page cultural heritage and visitor guide to Sipalay City, Negros Occidental. The guide introduces local landmarks, community celebrations, and practical travel information.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Getting started

```sh
npm install
npm run dev
```

The development server starts in background mode at `http://localhost:4321`.

Manage the background server with:

```sh
npx astro dev status
npx astro dev logs
npx astro dev stop
```

## Pages

- `/` — Sipalay introduction, destination overview, featured landmarks and festival, and links to each guide page.
- `/landmarks/` — Sipalay attractions, OpenStreetMap overview, and map links for each place.
- `/festivals/` — Local festivals, a cultural calendar, and visitor etiquette.
- `/visit/` — Transport notes, seasonal guidance, tourism office hours, and a visitor feedback form demonstration.

## Theme and photos

- Use the header control to switch between light and dark themes. The choice is saved in local storage.
- Sipalay photos are linked from Wikimedia Commons and credited with their license beside each image.
- Landmark and festival content is kept with the relevant page. The tourism feedback form is a front-end demonstration and does not transmit messages.

Build the static site with `npm run build`.
