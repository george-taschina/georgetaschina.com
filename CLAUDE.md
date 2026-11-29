# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Executive personal website and B2B AI advisory platform for **George Cosmin Taschina** — Senior AI & Software Engineer (8 years of experience), currently **Senior Software Engineer — AI Enablement & Growth at TryHackMe** (March 2026 – Present). Built with Nuxt 4, TypeScript, and Tailwind CSS featuring a refined, executive, architecture-first dark engineering aesthetic.

**Design Philosophy**: High-trust, architecture-first executive dark aesthetic inspired by Linear, Vercel, Anthropic, and Stripe. Crisp editorial typography, interactive reference architecture blueprints, verified production telemetry benchmarks, and dual positioning for international tech leaders and Italian B2B SME / institutional advisory (*AI Sartoriale* & *Voucher Digitalizzazione PMI 2026*).

## Development Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run preview  # Preview production build
npm run generate # Generate static site
```

## Architecture

### Tech Stack
- **Framework**: Nuxt 4 (compatibility version 4)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with executive dark engineering palette
- **Icons**: lucide-vue-next

### Project Structure
```
app/
├── app.vue                         # Root component
├── assets/css/main.css             # Executive dark theme & architectural panel utilities
├── components/
│   ├── layout/
│   │   ├── TheNavbar.vue           # Executive brand signature + numbered section navigation
│   │   └── TheFooter.vue           # Coordinates, social links & copyright
│   └── sections/
│       ├── HeroSection.vue         # Executive positioning + interactive 3-layer Reference Architecture Blueprint
│       ├── ServicesSection.vue     # 4-Week Production AI Sprints, MCP Factories & Italian B2B/PMI Grant Advisory
│       ├── AboutSection.vue        # Engineering principles, Nov 2026 AI Buildcamp certification & 3-domain stack matrix
│       ├── ExperienceSection.vue   # Executive career track record (TryHackMe, Fleequid, Facile.it, Wezard, Rivelo, etc.)
│       ├── ProjectsSection.vue     # Flagship case studies (ChefHub, Production RAG/MCP, Fleequid, Rivelo)
│       └── ContactSection.vue      # Executive discovery CTA & direct coordinates (+39 366 105 6834)
├── layouts/
│   └── default.vue                 # Navbar + slot + Footer
├── lib/
│   └── utils.ts                    # cn() helper
└── pages/
    └── index.vue                   # Single page with SEO meta & Schema.org Person JSON-LD

public/                             # Static assets, sitemap.xml, robots.txt, site.webmanifest
nuxt.config.ts                      # Nuxt + SEO configuration
tailwind.config.ts                  # Theme configuration
```

### Deployment
- **Build output**: `.output/` directory
- **Preview**: `node .output/server/index.mjs`
- **Cloud Run**: Automated GCP Cloud Build triggers on push to `main` (`georgetaschina-com` service in `europe-west4` and `europe-west12` under project `georgetaschina`).
