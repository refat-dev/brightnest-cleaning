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

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `src/lib/images.ts`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Cleaner happily vacuuming a bright, modern living room | [@silverkblack](https://unsplash.com/@silverkblack) | [image](https://images.unsplash.com/photo-1758273705627-937374bfa978) |
| Cleaner in yellow gloves wiping a wooden surface | [@silverkblack](https://unsplash.com/@silverkblack) | [image](https://images.unsplash.com/photo-1758272421751-963195322eaa) |
| Cleaner mopping a wooden floor | [@silverkblack](https://unsplash.com/@silverkblack) | [image](https://images.unsplash.com/photo-1758272422155-d898efd14f81) |
| Hand holding a yellow spray bottle | [@jeshoots](https://unsplash.com/@jeshoots) | [image](https://images.unsplash.com/photo-1563453392212-326f5e854473) |
| Cleaner vacuuming a bright living room | [@silverkblack](https://unsplash.com/@silverkblack) | [image](https://images.unsplash.com/photo-1758523670739-0d26a3ee976d) |
| Gloved hands cleaning a desk | [@towfiqu999999](https://unsplash.com/@towfiqu999999) | [image](https://images.unsplash.com/photo-1627905646269-7f034dcc5738) |
| Cleaner mopping a bright, modern living room floor | [@silverkblack](https://unsplash.com/@silverkblack) | [image](https://images.unsplash.com/photo-1758273238415-01ec03d9ef27) |
| Gloved hand wiping a white surface | [@uniqueton](https://unsplash.com/@uniqueton) | [image](https://images.unsplash.com/photo-1585421514284-efb74c2b69ba) |
| Open-plan office with rows of white desks | [@adolfofelix](https://unsplash.com/@adolfofelix) | [image](https://images.unsplash.com/photo-1577412647305-991150c7d163) |
| Room with moving boxes beside a window | [@allysphotos](https://unsplash.com/@allysphotos) | [image](https://images.unsplash.com/photo-1663625318264-695d2d04f11a) |
| Kitchen under renovation with covered cabinets | [@immorenovation](https://unsplash.com/@immorenovation) | [image](https://images.unsplash.com/photo-1618832515490-e181c4794a45) |
| Beige sofa and armchair in a bright room | [@fromitaly](https://unsplash.com/@fromitaly) | [image](https://images.unsplash.com/photo-1560448204-e02f11c3d0e2) |
| Open loft living room and kitchen | [@baileyal3xander](https://unsplash.com/@baileyal3xander) | [image](https://images.unsplash.com/photo-1649083048337-4aeb6dda80bb) |
| Modern office lounge with plants | [@copernicowork](https://unsplash.com/@copernicowork) | [image](https://images.unsplash.com/photo-1604328698692-f76ea9498e76) |
| Grey sofa on a freshly finished parquet floor | [@lotusdnp](https://unsplash.com/@lotusdnp) | [image](https://images.unsplash.com/photo-1584622781564-1d987f7333c1) |
| Empty, freshly cleaned room with white walls | [@kelli_mcclintock](https://unsplash.com/@kelli_mcclintock) | [image](https://images.unsplash.com/photo-1573376671746-70277de7eb0e) |
| Clean dental treatment room | [@karibjorn](https://unsplash.com/@karibjorn) | [image](https://images.unsplash.com/photo-1704455306251-b4634215d98f) |
| Grey upholstered armchair beside a white wall | [@syahrinseth](https://unsplash.com/@syahrinseth) | [image](https://images.unsplash.com/photo-1623353283172-2518d7e6f5ab) |
| Tidy, sunlit living room | [@karaeads](https://unsplash.com/@karaeads) | [image](https://images.unsplash.com/photo-1554995207-c18c203602cb) |
| Assorted eco cleaning supplies on a counter | [@olsemaj](https://unsplash.com/@olsemaj) | [image](https://images.unsplash.com/photo-1759846866217-e627e4478f82) |
| Woman cleaning a kitchen sink with a cloth | [@everdrop](https://unsplash.com/@everdrop) | [image](https://images.unsplash.com/photo-1642505172378-a6f5e5b15580) |
| Portrait of Elena Ruiz | [@arthurobraga](https://unsplash.com/@arthurobraga) | [image](https://images.unsplash.com/photo-1760543998147-117ae5649c5c) |
| Portrait of Daniel Osei | [@itayverchik](https://unsplash.com/@itayverchik) | [image](https://images.unsplash.com/photo-1600878459138-e1123b37cb30) |
| Portrait of Mei Tanaka | [@gill4444](https://unsplash.com/@gill4444) | [image](https://images.unsplash.com/photo-1586522434115-38d718beeca5) |
| Portrait of Sam Patel | [@albertdera](https://unsplash.com/@albertdera) | [image](https://images.unsplash.com/photo-1506794778202-cad84cf45f1d) |
