# TRENDING FITNESS

High performance athletic training club website for **Trending Fitness** (`2nd Floor, Rajput Haveli, X' Roads, Chevella Road, Opp. Lotus Temple/Kamaldham Mandir, Himayatnagar, Moinabad, Telangana - 500075, India`).

Live site: https://trending-fitness.vercel.app/

## Tech Stack
- React 18 + Vite 5 + Tailwind CSS + GSAP ScrollTrigger
- Hosted statically on Vercel via [vercel.json](./vercel.json) with security headers, CSP, SPA rewrites, and cache rules

## Project Structure
- `src/App.jsx` — Clean path/hash router, route metadata, lazy chunk boundaries, and layout landmarks
- `src/components/layout/` — Global `Navbar.jsx` (with top-layer mobile navigation drawer) and `Footer.jsx`
- `src/components/sections/` — Homepage sections (`Hero`, `Philosophy`, `FacilitiesBento`, `TrainersDirectory`, `HomeTransformationsPreview`, `ScheduleExplorer`, `MembershipTiers`, `Testimonials`)
- `src/components/pages/` — Lazy-loaded views (`TransformationsPage`, `AboutTrainerPage`)
- `src/components/modals/` — Top-layer dialogs (`TourBookingModal`, `ClassBookingModal`, `TransformationLightbox`)
- `src/components/ui/` — Shared primitives (`NativeDialog`, `TransformationCard`)
- `src/data/clubData.js` — Club hours, pricing tiers, schedule, facilities, transformations, and Coach Akshay profile
- `src/utils/` — `gsapMotion.js` ScrollTrigger choreography and `inquiryTransport.js`
- `public/images/` — Organized media library (`brand/`, `coaches/`, `facilities/`, `hero/`, `pricing/`, `transformations/`)
- `public/` — Root icons & crawler metadata (`apple-touch-icon.png`, `robots.txt`, `sitemap.xml`)
- `scripts/prerender-routes.mjs` — Static metadata prerender script for `/transformations` and `/about-trainer`

## Commands
- **Development:** `npm run dev` (starts local Vite dev server on `http://localhost:3000`)
- **Production Build:** `npm run build` (bundles `dist/` via Vite and runs `scripts/prerender-routes.mjs`)
- **Local Preview:** `npm run preview` (serves built `dist/` locally)

## Environment Variables
- **`VITE_INQUIRY_WEBHOOK_URL` (optional):** Unauthenticated public HTTPS form webhook URL; when unset, Tour, Class, and Dispatch forms open WhatsApp (`+91 7032939819`) or email (`angallaakshay@gmail.com`) directly in the browser. Never store secrets in `VITE_*` variables.
