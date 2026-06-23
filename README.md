# Trendora Clout — Marketing Site (Phase 1)

A premium, motion-driven marketing & lead-generation website for **Trendora Clout**, a data-driven Brand × Creator collaboration platform.

> _See beyond. Plan smarter. Create impact._

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.4 |
| Animation | Framer Motion 11 |
| Smooth scroll | Lenis |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Icons | Lucide React |
| Counters | React CountUp |
| Fonts | `next/font` — Playfair Display (display) + Montserrat (body) |

## Pages

- **`/`** — Cinematic home: hero with live creator-network visualisation, problem→solution narrative, 3-step "how it works", verified creator showcase, analytics preview, testimonials, final CTA.
- **`/discovery`** — Creator marketplace with search, platform / category / follower filters, sort, and a profile modal with a Trendora Trust Score.
- **`/dashboard`** — Investor-grade SaaS dashboard demo: sidebar, KPI widgets, campaign-growth / ROI / audience charts (Recharts), campaign timeline, notifications and a live activity feed.
- **`/contact`** — Multi-step Brand/Creator onboarding with an animated progress bar, Zod validation and a success animation.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build & run production:

```bash
npm run build
npm run start
```

## Design system

Brand tokens live in `tailwind.config.ts`:

- **Ink** `#0A0F14` (deep near-black background)
- **Teal** `#008783` / **Glow** `#36E3D9` (turquoise accent)
- **Mist** `#E6EBEF` (body text) · **Cloud** `#FFFFFF`

Reusable primitives: `Button`, `Card`, `Badge`, `Modal`, `Input/Select`, `Section`, plus motion helpers `Reveal`, `Stagger`, `Magnetic`, `SpotlightCard`, `Counter`, `Particles` and the brand `Logo` / `OwlMark`.

## Project structure

```
src/
  app/            # routes, layout, metadata, sitemap, robots, og image
  components/     # ui/ primitives, motion/ helpers, layout/ (Navbar, Footer)
  sections/       # home/, discovery/, dashboard/, contact/
  data/           # mock influencers, testimonials, dashboard data
  hooks/          # useMagnetic
  lib/            # fonts, utils, zod validation
  types/          # shared TS types
```

## Notes

- All data is **mock** (`src/data/*`). Swap for a CMS/API in production.
- Creator imagery uses Unsplash + pravatar (whitelisted in `next.config.mjs`).
- Animations respect `prefers-reduced-motion`.
- Deploy on **Vercel** — zero config.
