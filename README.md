# Brightnest — Home Cleaning (UClean-inspired)

> **Live demo:** https://refat-dev.github.io/brightnest-cleaning/  
> **Repository:** https://github.com/refat-dev/brightnest-cleaning

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/brightnest-cleaning/
```

`build:pages` builds the site under the `/brightnest-cleaning/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.

GitHub Pages can't run server code, so on the live demo the shim handles the `/api/*` calls in the browser. Forms, validation and the other flows still work, but the data is saved in your browser's localStorage, and every message says "(Demo mode: saved in your browser.)". To store real submissions on a server, deploy the normal Node build (`npm run build` + `npm start`), as described below.


A complete cleaning-company website. The layout follows the **UClean** reference: transparent header with phone + "Book" CTA, gradient-blob hero with a giant headline and supplies illustration, dark-blue about block, six service cards, feature icons, a yellow counter strip, trust ratings, "six reasons", pricing plans, testimonials, split CTA and FAQ + careers. The brand, copy, illustration and code are original.

## Pages
Home · Services · 6 service detail pages · How it Works · Pricing · Projects (filterable) · About · Blog + 3 articles · Contact · **Book** (3-step booking with live price) · 404 · sitemap · robots.txt

## Working features
- **Booking** (`/book`): service → rooms/extras/frequency → date, time and contact. The estimate updates live. `POST /api/booking` validates everything (no past dates) and **re-computes the price on the server** using the same `estimate()` function, then returns a reference number
- **Contact** (`/api/contact`, with honeypot) and **newsletter** (`/api/newsletter`, de-duplicated), with loading, success and error states
- Filterable projects grid, testimonial slider (buttons + swipe), accessible FAQ (`<details>`), mobile menu (ESC to close)
- SEO: per-page title/description/canonical/Open Graph, LocalBusiness JSON-LD, sitemap, robots.txt

## Motion
| Effect | How |
|---|---|
| Page transitions | Astro View Transitions (`<ViewTransitions />`, slide) |
| Gradient blobs that drift and follow the pointer | CSS keyframes + GSAP |
| Floating supplies + twinkling sparkles | SVG + CSS keyframes |
| Word-mask headings, fade-up/stagger reveals, count-up stats, parallax collage | GSAP ScrollTrigger via `data-split`, `data-reveal`, `data-count`, `data-parallax` |
| Magnetic CTA buttons, 3D tilt cards | GSAP (mouse only) |
| Scroll progress bar, header turns solid on scroll | vanilla JS |
| Booking step transitions + animated price counter | Web Animations API |

`prefers-reduced-motion` turns all motion off.

## Stack
Astro 4 (hybrid: static pages + Node API endpoints) · Tailwind CSS 3 · GSAP + ScrollTrigger · @astrojs/node · @astrojs/sitemap · self-hosted Quicksand / Open Sans.

## Run
```bash
npm install
cp .env.example .env
npm run dev            # http://localhost:4321
npm run build
npm start              # node ./dist/server/entry.mjs  (HOST / PORT env)
```
Deploy to any Node host. Bookings and messages are stored in `DATA_FILE`, so use a persistent volume. To deploy as a fully static site, remove the API routes and point the forms at a form service.
