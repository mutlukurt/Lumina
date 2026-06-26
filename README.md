<div align="center">

# LUMINA

### Elite Design & Digital Momentum — a cinematic, motion-driven agency landing experience

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

---

## Overview

**LUMINA** is a single-page, high-end agency landing experience built to an Awwwards-grade standard. It presents a fictional premium digital studio whose voice is confident, clinical, and forward-thinking — *"We engineer digital momentum. Beyond design."*

The project is a showcase of **motion design + front-end engineering discipline**: every section is choreographed with scroll-linked parallax, viewport-triggered reveals, and tactile micro-interactions, while remaining fully responsive and tuned for top-tier Lighthouse performance.

### Design language

| Principle | Implementation |
|-----------|----------------|
| **Aesthetic** | Dark, cinematic, minimalist — pure black (`#000000`) / deep charcoal (`#050505`) canvas |
| **Typography** | Geometric sans-serif. Massive headings with ultra-tight tracking (`-0.05em`), highly legible body text |
| **Contrast** | High-contrast white / off-white type on black |
| **Borders** | Ultra-thin, subtle dividers (`border-white/10`) separating sections and grid items |
| **No** | ❌ Neobrutalism · ❌ Glassmorphism — strictly avoided |

---

## Features

### Sections
- **Navbar** — Fixed, thin bottom border, sleek text logo, live London (GMT) clock, animated **"Let's Talk"** button with a slide-up fill micro-interaction, and a responsive hamburger menu.
- **Hero** — Full-screen cinematic backdrop with a dark gradient overlay. Massive `LUMINA` wordmark that performs a slow, masked **rise + fade** reveal on load, plus a scroll parallax drift.
- **Manifesto ("The Vision")** — Sticky left heading with large fade-up copy blocks scrolling beside it.
- **Case Studies** — Asymmetrical, masonry-style two-column grid. Cinematic imagery with `overflow-hidden` wrappers and slow `scale-105` hover zoom, project titles, categories, and year badges.
- **Kinetic Statement** — A mid-page bold slogan that scales and rises, driven directly by scroll position (spring-smoothed).
- **Services** — Interactive accordion capability panels synced to a full-height parallax image rail.
- **Process** — Sticky-heading scroll narrative of the studio's four-step methodology.
- **Metrics / Scale** — Clean 1px-bordered grid of headline figures with masked count-up reveals.
- **Footer** — Massive cropped `LUMINA` logotype, minimalist link columns, office locations, and a clean newsletter capture form with a thin underline and success state.
- **Contact Drawer** — A spring-animated slide-out panel ("Let's Talk") with a full inquiry form and dispatch confirmation state.

### Motion & interaction
- **Scroll reveals** — `whileInView` fade-up (`opacity 0 → 1`, `y 20 → 0`) across sections, fired once per element.
- **Parallax** — `useScroll` + `useTransform` move hero text/background, the service image, and the kinetic statement at different speeds than the page scroll.
- **Sticky choreography** — Manifesto & Process headings pin via `position: sticky` while content scrolls beside them.
- **Micro-interactions** — Slide-up button fills, rotating arrows, hover image zoom, animated scroll-progress bar, and a pulsing live clock.
- **Reduced motion** — Honors `prefers-reduced-motion` for accessibility and low-power devices.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | **Next.js 16** (App Router, Turbopack) |
| UI library | **React 19** |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS 4** (`@tailwindcss/postcss`) |
| Animation | **Framer Motion 12** (via `LazyMotion` for a minimal bundle) |
| Icons | **lucide-react** |
| Fonts | **Syne** (display) + **Space Grotesk** (mono/UI) via `next/font` (self-hosted, build-time optimized) |
| Image tooling | **sharp** (offline WebP conversion + blur placeholders) |

---

## Architecture

```
Lumina/
├── app/
│   ├── layout.tsx        # Root layout, metadata, next/font (Syne + Space Grotesk)
│   ├── page.tsx          # Entire single-page experience (client component)
│   ├── globals.css       # Theme tokens, base styles, scrollbar, reduced-motion
│   └── blur-data.json    # Generated base64 blur placeholders for every image
├── public/
│   ├── hero-bg.webp      # Optimized hero backdrop
│   ├── service-bg.webp   # Optimized services rail
│   └── case-*.webp       # Optimized case-study imagery
├── scripts/
│   └── optimize-images.mjs  # sharp pipeline: PNG → WebP + blur data
├── next.config.ts        # AVIF/WebP formats, caching, compression
├── tsconfig.json
└── package.json
```

### Key decisions
- **Single-file page composition.** The experience lives in `app/page.tsx` as a typed client component. Data (case studies, services, process steps, metrics) is modeled with explicit TypeScript interfaces and rendered via `.map()` for clarity and easy iteration.
- **Theme via CSS variables + Tailwind 4.** `globals.css` defines the black canvas, font-family bindings (`--font-syne`, `--font-space-grotesk`), custom scrollbars, selection colors, and global `scroll-padding-top` so in-page anchors land cleanly below the fixed navbar.
- **Self-hosted fonts.** `next/font/google` fetches and self-hosts Syne and Space Grotesk at build time (zero render-blocking third-party requests, automatic `font-display: swap`, and fallback metric adjustment to minimize CLS).
- **Deterministic, accessible navigation.** The mobile menu closes and then smooth-scrolls to the target after the exit animation settles, with an 80px offset for the fixed header.

---

## Performance & Optimization

Performance was treated as a first-class feature — **without removing any visual or motion capability**.

### Image pipeline (the biggest win)
The AI-generated source art shipped as **~12.6 MB of PNGs**. A `sharp` script (`scripts/optimize-images.mjs`) converts them to right-sized **WebP** and emits tiny base64 **blur placeholders**:

| Asset | Before (PNG) | After (WebP) |
|-------|-------------:|-------------:|
| hero-bg | 1.53 MB | **14 KB** |
| service-bg | 1.83 MB | **21 KB** |
| case-eclipse | 2.77 MB | **177 KB** |
| case-apex | 2.35 MB | **31 KB** |
| case-kronos | 2.37 MB | **68 KB** |
| case-aether | 1.78 MB | **41 KB** |
| **Total** | **~12.6 MB** | **~352 KB** (≈ **97%** smaller) |

### `next/image` everywhere
- `fill` + responsive `sizes` so each viewport downloads only what it needs.
- `priority` on the hero (LCP), lazy-loading for all off-screen imagery.
- `placeholder="blur"` with generated blur data → **zero CLS** and a premium fade-in.
- `next.config.ts` serves **AVIF → WebP**, with a 1-year `minimumCacheTTL`.

### JavaScript footprint
- **`LazyMotion` + `m` components** load only the `domAnimation` feature set instead of the full `motion` bundle (~34 KB → ~5 KB initial), drastically cutting mobile Total Blocking Time while keeping every animation identical.
- Unused imports/icons trimmed; production source maps disabled; `compress` + `poweredByHeader: false`.

### Results
- Engineered to target **95+ Lighthouse** on both mobile and desktop (measure against the **production** build — see note below).

> ⚠️ **Measure on production, not dev.** `next dev` is intentionally unoptimized (HMR, unminified React). Always benchmark with `npm run build && npm start`.

---

## Getting Started

### Prerequisites
- Node.js 18.18+ (Node 20+ recommended)
- npm

### Installation

```bash
git clone https://github.com/mutlukurt/Lumina.git
cd Lumina
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build (use this for Lighthouse)

```bash
npm run build
npm start
```

### Re-optimize images (after replacing source art)

```bash
node scripts/optimize-images.mjs
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Turbopack dev server |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `node scripts/optimize-images.mjs` | Convert source PNGs → WebP + regenerate blur data |

---

## Responsiveness

Mobile-first and verified across breakpoints — phones, foldables, tablets (iPad / iPad Pro), and desktop. Sticky sections collapse gracefully, the masonry grid stacks into a single column, parallax and reveals remain intact, and the hero uses dynamic viewport units (`svh`) so mobile browser chrome never causes layout jumps.

---

## License

Released under the **MIT License**. Imagery is AI-generated for demonstration purposes.

<div align="center">

Crafted with precision — **LUMINA** · Beyond design.

</div>
