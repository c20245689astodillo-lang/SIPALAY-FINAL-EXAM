# Sipalay Coastal Heritage Guide

A multi-page cultural heritage and local visitor guide to Sipalay City, Negros Occidental. It introduces six coastal and natural landmarks, four local festivals, practical travel notes, and a contact form for visitor questions.

## Pages

- `/` — Destination introduction, overview, and three featured highlights.
- `/landmarks/` — Six landmarks, a Google Map of Sipalay, and individual map links.
- `/festivals/` — Four festivals and visitor etiquette guidance.
- `/visit/` — Practical travel information and the visitor inquiry form.
- `/thanks/` and `/error/` — Contact form response pages.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Run locally

```powershell
npm install
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

The development server runs in background mode at `http://localhost:4321`.
Add your own Resend values to `.env` before trying to send an inquiry. Keep `.env` private; `.env.example` contains placeholders only.

Manage the background server with:

```sh
npx astro dev status
npx astro dev logs
npx astro dev stop
```

Create a production build with:

```sh
npm run build
```

## Visitor contact form

The form sends its request to the server route at `/api/contact`. The Resend key and recipient address are read only on the server from these environment variables:

```text
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=your_inbox@example.com
```

Set these values in `.env` for local work and in the Vercel project's Environment Variables for each deployment environment. Do not put a Resend key in browser code, screenshots, README files, or Git. The example sender `onboarding@resend.dev` is suitable for initial testing; use a verified sending domain for production delivery to other recipients.

The endpoint validates submitted fields on the server and includes a honeypot field. The visitor's address is used as the reply-to address.

## Motion, themes, and accessibility

- GSAP animates the home introduction and inner-page headers, reveals content while scrolling, and drives the reading progress bar.
- Motion is skipped when the operating system requests reduced motion.
- The light/dark theme preference is saved in browser local storage.
- Layout and navigation adjust for mobile viewports.

## Images

The landmark and festival cards use local photographs in `src/pages/images/`, with distinct images selected for each attraction or event. Images provided for the Pasaway Handurawan and Burangoy Kite festivals are included in the same folder.

## Deployment and submission

The project includes the Astro Vercel adapter for the server-side contact endpoint. Connect this repository to Vercel, set the two environment variables above, and deploy. The static pages are built with `npm run build`.

- Repository: [SIPALAY-FINAL-EXAM](https://github.com/c20245689astodillo-lang/SIPALAY-FINAL-EXAM)
- Live Vercel site: [sipalaycity-eta.vercel.app](https://sipalaycity-eta.vercel.app/)

## Project structure

- Reusable layouts and page components are in `src/layouts/` and `src/components/`.
- Landmark, festival, and home highlight arrays are in `src/data/`.
- Local photos are stored in `src/pages/images/`.
