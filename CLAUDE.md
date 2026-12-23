# CLAUDE.md

Guidance for agents working on George Cosmin Taschina's personal website (`georgetaschina.com`).

## Project Overview

Personal, editorial bilingual website for **George Cosmin Taschina** — software engineer (AI Enablement at TryHackMe, co-founder & CTO of ChefHub.it, backend developer since 2019, D&D player/DM).

Design direction: **"Pinstripe & a Plastic Cup"** — derived from George's own portrait (navy pinstripe blazer, pearls, red pocket square, plastic cup) and his Italian roots. Chalk-white paper, pinstripe navy, pocket-square red, warm pearl, self-hosted Bodoni Moda display over Archivo body, a short red accent bar and red square stitch bullet markers, real photography, and recorded outputs from his real D&D agent benchmark as the interactive proof.

Languages: **Italian is the default at `/`** and **English is at `/en`**. Both locales are real translated copy with identical facts/numbers and reciprocal `hreflang`.

## Commands

```bash
npm run dev        # dev server (default http://localhost:3000)
npm run build      # production build into .output/
npm test           # node --test tests/*.test.mjs (zero npm test deps; python3 + Pillow needed for icon checks)
npm run generate   # static generation if ever needed
```

Verify production SSR and assets against a locally running built server:

```bash
npm run build
PORT=3105 HOST=127.0.0.1 node .output/server/index.mjs &
node scripts/verify-ssr.mjs http://127.0.0.1:3105
node scripts/verify-browser.mjs http://127.0.0.1:3105 /tmp/opencode/shots
```

Note: `npm run lint` points to `eslint .` but this repo currently has no ESLint config — it is not a project gate.

## Architecture

Nuxt (`nuxt ^3.16.1` with `future.compatibilityVersion: 4`, `app/` directory), Vue 3 `<script setup lang="ts">`, Tailwind layout utilities over one plain-CSS design-token stylesheet. Keep Nuxt version unchanged.

```
app/
├── app.vue                         # <NuxtPage /> only — no NuxtLayout wrapper
├── assets/css/main.css             # single stylesheet: palette vars, fonts, shared classes, motion rules
├── components/
│   ├── GeorgePage.vue              # composition root for a locale: SEO meta, head links, JSON-LD, layout
│   ├── SiteHeader.vue              # wordmark, 3 anchor links, locale switch, email link, skip link
│   ├── HeroSection.vue             # pinstripes, red accent bar, H1 (with greeting span), portrait, CTAs
│   ├── DndDemo.vue                 # interactive switcher over 3 recorded benchmark presets
│   ├── WorkStories.vue             # ChefHub story, TryHackMe + open source, #experience career rows
│   ├── OffDuty.vue                 # 4 personal blocks: D&D table, food/IG, MerdGatto cat, WoW
│   ├── Principles.vue              # 3 hairline principle rows
│   └── SiteFooter.vue              # dark navy close, two doors (company / human), social links
├── lib/
│   ├── content.types.ts            # SiteContent and related interfaces (type-only imports)
│   ├── content.it.ts               # Italian copy (export const content: SiteContent)
│   ├── content.en.ts               # English copy (export const content: SiteContent)
│   ├── dnd-presets.ts              # verbatim benchmark rows + formatToolCall / formatToolTrace
│   └── seo.ts                      # SITE_ORIGIN, locale paths, buildPersonJsonLd, buildLocaleHead
└── pages/
    ├── index.vue                   # <GeorgePage lang="it" />
    └── en.vue                      # <GeorgePage lang="en" />

public/
├── images/george-portrait.jpg      # real portrait (960x1440)
├── images/chefhub-live.webp        # real capture of chefhub.it Milano search (1280x800)
├── share.jpg                       # OG image (1200x630) with real portrait
├── favicon.svg + PNG icons         # navy GT monogram with red bar
├── sitemap.xml                     # / and /en with xhtml:link hreflang alternates
└── site.webmanifest

scripts/
├── verify-html.mjs                 # pure verifyPageHtml(html, lang) checks (<link> canonical/hreflang + bans)
├── verify-ssr.mjs                  # fetches / and /en + local images from a running server
└── verify-browser.mjs              # zero-dependency CDP browser checks via installed Chrome

tests/                              # node:test .mjs suites importing app/lib/*.ts directly
docs/superpowers/                   # design spec, implementation plan, verification log
```

Locale routes are `app/pages/index.vue` (Italian, `/`) and `app/pages/en.vue` (English, `/en`). Copy lives only in `app/lib/content.it.ts` and `app/lib/content.en.ts`. When changing copy, update both locales in the same commit — `tests/content.test.mjs` asserts deep structural parity.

The D&D demo presets in `app/lib/dnd-presets.ts` are copied byte-for-byte from `george-taschina/dnd-rag-assistant` `evals/results_judged.json` at pinned commit `ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc`. Never paraphrase or hand-edit their `question`/`answer` strings — `tests/dnd-presets.test.mjs` checks SHA-256 hashes and exact tool arrays. Always label them as recorded test outputs replayed on the page, never as live LLM responses.

## Design and Copy Guardrails

Design tokens (5 colors only):
- `--paper: #FBFAF6`, `--ink: #17233D`, `--ink-soft: #4E5668`, `--red: #C4252D`, `--pearl: #EDE9E0`.
- `--red` on `--ink` is 2.72:1 — never put red text or red links on the dark navy footer. On `.dark-close` use `--paper` text/links and `--paper` focus outlines; primary buttons keep `--red` fill with `--paper` text (5.51:1).

Typography and style rules:
- Self-hosted via `@fontsource-variable/bodoni-moda` (`opsz.css`) and `@fontsource-variable/archivo` (`wght.css`) imported in `nuxt.config.ts`. Do not load Google Fonts, Geist, or Inter.
- Headings are Bodoni Moda roman only (`font-style: normal`). Never italicize or recolor a single word of a heading.
- Body is Archivo, max measure `62ch`. Monospace only for literal tool calls/JSON args.
- Use hairline rules and whitespace for structure. No uniform rounded shadowed card grids, no pill badges above H1, no ALL-CAPS tracked eyebrows, no `01 //` labels on non-sequences, no `→` on links, no sticky bottom CTA bar, no scroll-triggered fade reveals.
- Motion is a single load-time hero settle (`hero-settle` CSS `@keyframes` with `backwards` fill mode) plus user-triggered preset switches and short link hover transitions. Everything stays visible in SSR HTML without JS, and `@media (prefers-reduced-motion: reduce)` disables all animation.

Banned aesthetics to never bring back:
- Never model or brief this site on Linear-style SaaS templates, Vercel-style clones or other startup house styles.
- No dark obsidian page background, bronze `#a08672`, emerald/amber theme tokens, painterly-landscape canvases, or fake HR handbook chat widgets.
- No stock illustrations or photos of other people presented as George or his team.

Content facts and personal boundaries (confirmed by George — `tests/` and `scripts/verify-html.mjs` enforce them):
- Career start is **2019** (`dal 2019` / `since 2019`) — never "8 years" / "8 anni".
- Fleequid conversion lift is **+20% only** and belongs only to Fleequid (never `30%` or ranges, never in TryHackMe copy).
- Rivelo is **zero-downtime migration to GCP and Kubernetes with no percentage**.
- Do not publish George's phone number (no phone number field in JSON-LD, no `tel:` links). Contact is email and social DMs.
- Do not add grant/voucher scheme copy, the local Fresonara sports-club site, or guitar/music mentions — George opted out of these.
- Approved personal topics on the page: D&D table and local DM copilot on his home GPU (no ports/IPs), food and humour with Instagram link, **MerdGatto (his cat)**, and WoW Shadow Priest.
- Approved social URLs: Instagram `https://www.instagram.com/georgee_littlepocket`, GitHub `https://github.com/george-taschina`, LinkedIn `https://www.linkedin.com/in/george-taschina/`, X `https://x.com/george_taschina`, ChefHub `https://chefhub.it`.

## Project Agent Setup

Project-local OpenCode skills/MCP are configured in `opencode.json` and `skills-lock.json`, with skills in `.agents/skills/` and `.opencode/skills/` (Superpowers plugin, Playwright MCP, frontend-design, emil-design-eng, better-interface, impeccable, etc.). Start OpenCode with `/home/george/georgetaschina.com` as working directory so the project `opencode.json` loads Superpowers and Playwright MCP.

## Deployment

- Multi-stage `Dockerfile` (`node:22-alpine`): runs `npm i` and `npm run build`, then copies `.output` into a runtime image running `node /app/server/index.mjs` on port `3000`.
- Cloud Run deployment runs automatically via GCP Cloud Build on push to `main` (project `georgetaschina`, service `georgetaschina-com`).
- **Always work on a feature branch.** Never push to `main`, merge to `main`, or deploy without George's explicit approval.
