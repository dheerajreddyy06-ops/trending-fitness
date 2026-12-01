# TRENDING FITNESS

High performance athletic training club website for **Trending Fitness** (`2nd Floor, Rajput Haveli, X’ Roads, Chevella Road, Opp. Lotus Temple/Kamaldham Mandir, Himayatnagar, Moinabad, Telangana – 500075, India`).

## Tech Stack
- React 18 + Vite 5 + Tailwind CSS + GSAP ScrollTrigger
- Built output (`dist/`) served via hardened Node.js server ([server.js](./server.js))

## Project Structure
- `src/App.jsx` — Clean path/hash router, route metadata, lazy chunk boundaries, and layout landmarks
- `src/components/layout/` — Global `Navbar.jsx` and `Footer.jsx`
- `src/components/sections/` — Homepage sections (`Hero`, `Philosophy`, `FacilitiesBento`, `TrainersDirectory`, `HomeTransformationsPreview`, `ScheduleExplorer`, `MembershipTiers`, `Testimonials`)
- `src/components/pages/` — Lazy-loaded views (`TransformationsPage`, `AboutTrainerPage`)
- `src/components/modals/` — Top-layer dialogs (`TourBookingModal`, `ClassBookingModal`, `TransformationLightbox`)
- `src/components/ui/` — Shared primitives (`NativeDialog`, `TransformationCard`)
- `src/data/clubData.js` — Club hours, pricing tiers, schedule, transformations, and Coach Akshay profile
- `src/utils/` — `gsapMotion.js` choreography and `inquiryTransport.js`
- `public/images/` — Optimized `.webp` assets (`26` files) alongside `favicon.svg`, `robots.txt`, and `sitemap.xml`
- `scripts/prerender-routes.mjs` — Static metadata prerender script for `/transformations` and `/about-trainer`

## Commands
- **Development:** `npm run dev` (binds locally at `http://localhost:3000`)
- **Production Build:** `npm run build` (emits `dist/` without source maps and runs route prerender)
- **Production Server:** `node server.js` (serves `dist/` with strict CSP, security headers, and path/dotfile protection)

## Pre-Deployment Checklist
- **HTTPS / Reverse Proxy:** Terminate TLS at your host/proxy, redirect HTTP to HTTPS, strip/overwrite incoming `X-Forwarded-*` headers at the proxy edge, and run with `TRUST_PROXY=true` (and `FORCE_HSTS=true` once HTTPS is live).
- **Public Inquiry Endpoint (`VITE_INQUIRY_WEBHOOK_URL`):** Any `VITE_*` variable is embedded publicly in client JS; never store private API keys or secrets there, enable rate limiting/spam filtering on the endpoint, and allow its origin via `CSP_CONNECT_ORIGINS`.
- **Canonical Domain:** Set your live origin URLs inside `public/sitemap.xml` and `public/robots.txt` prior to launch.

