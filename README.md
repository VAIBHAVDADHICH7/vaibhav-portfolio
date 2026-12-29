# Vaibhav Dadhich — 3D Developer Portfolio

Personal portfolio built with **Astro 5**, **React 18**, **Three.js** (`@react-three/fiber`), **Framer Motion**, and **Tailwind CSS**.

## Features
- **Interactive 3D WebGL Scenes:** Lazy-loaded Three.js Quantum Reactor navbar orb, Hero Living Core shader sphere, and Competency Gyroscope with viewport pausing (`IntersectionObserver`) and `prefers-reduced-motion` support.
- **3D UI & Motion:** Perspective-tilted project bento cards with interactive case study modals, Fibonacci 3D tech stack sphere, scroll-linked timeline laser spine, and `Ctrl+K` / `⌘K` Command Palette (`3D:HIGH` / `3D:LITE` toggle).
- **SEO & Performance:** Static Astro output, JSON-LD structured data, Open Graph metadata, `robots.txt`, `sitemap.xml`, and cache headers configured for Vercel.

## Project Structure
```text
├── public/                 # Static assets, favicon, robots.txt, sitemap.xml, _headers
├── src/
│   ├── components/
│   │   ├── layout/         # FuturisticNav HUD bar
│   │   ├── sections/       # Page sections (Hero, Process, Projects, Competency, Experience, Contact)
│   │   ├── three/          # Performance-gated Three.js / R3F WebGL scenes
│   │   ├── ui/             # Reusable UI primitives (CommandPalette, 3D Cards, TechStack3D, Cursor)
│   │   └── App.jsx         # Main React island orchestrator
│   ├── data/               # Portfolio content, projects, experience, certifications
│   ├── layouts/            # Astro document shell & SEO metadata
│   └── pages/              # Astro entry route
├── astro.config.mjs
├── package.json
└── vercel.json
```

## Quick Start

### Prerequisites
- Node.js (v18+)

### Install & Run
```bash
npm install
npm run dev      # Development server: http://localhost:4321
npm run build    # Build static site to dist/
npm run preview  # Preview production build
```

### Deployment (Vercel)
- Keep **Root Directory** blank/default (`.`) in Vercel Project Settings.
- `vercel.json` runs `npm ci` and `npm run build`, serving `dist/` with security and caching headers.

## Tech Stack
- Astro 5
- React 18
- Three.js (`0.182.0`) & `@react-three/fiber` (`8.18.0`)
- Framer Motion (`10.x`)
- Tailwind CSS (`3.4.x`)
