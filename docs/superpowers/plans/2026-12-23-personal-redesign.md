# Personal Website Redesign ("Pinstripe & a Plastic Cup") Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. (In OpenCode, skill IDs are bare names: `subagent-driven-development` or `executing-plans` — start OpenCode inside `/home/george/georgetaschina.com` so the project `opencode.json` loads the Superpowers plugin.)

**Goal:** Replace George Taschina's generic dark SaaS site with a personal, editorial bilingual Italian (`/`) and English (`/en`) site built around his real portrait, humour, projects, and recorded D&D agent benchmark outputs.

**Architecture:** Nuxt (`^3.16.1` with `future.compatibilityVersion: 4`, `app/` directory) + Vue 3 `<script setup lang="ts">` + Tailwind layout utilities over one plain-CSS design-token stylesheet. All copy lives in typed locale dictionaries (`app/lib/content.it.ts`, `content.en.ts`) rendered by one shared `<GeorgePage lang="it|en" />` composition root at `/` and `/en` with no Nuxt layout wrapper (`app/layouts/` deleted). Interactive D&D demo is pure client-side preset switching over three verbatim recorded benchmark rows from the pinned public `dnd-rag-assistant` repo — no live LLM calls, no API keys, no fake "live" typing. Tests use Node 22.23 native TypeScript type-stripping + `node:test` (zero new test dependencies), plus a dependency-free SSR HTML verifier and Playwright MCP browser checks.

**Tech Stack:** Nuxt 3.16 (`compatibilityVersion: 4`, `srcDir` = `app/`), Vue 3.5, Tailwind CSS 3 via `@nuxtjs/tailwindcss`, `@fontsource-variable/bodoni-moda`, `@fontsource-variable/archivo`, Node 22 built-in `node:test` / `node:assert` / `node:crypto` / `fetch`, Python 3 + Pillow (already installed — used only to prepare static images into `public/`), Playwright MCP (already configured in `opencode.json`).

**Spec:** `docs/superpowers/specs/2026-12-23-personal-redesign-design.md` (committed on `feat/personal-redesign` — read it together with this plan).

## Global Constraints

Every task inherits these constraints — violating any of them fails review:

- **Branch:** all work on `feat/personal-redesign` (already created). **Never push to `main`, never push to any remote, never trigger deployment** without George's explicit approval (`push` to `main` auto-deploys Cloud Run via GCP Cloud Build).
- **Palette (5 tokens, exact hex):** `--paper: #FBFAF6` (Chalk), `--ink: #17233D` (Pinstripe Navy), `--ink-soft: #4E5668` (Tailor's Chalk), `--red: #C4252D` (Pocket Square), `--pearl: #EDE9E0` (Pearl).
- **Verified contrast rules:**
  - `--ink` on `--paper` = 14.96:1; `--ink-soft` on `--paper` = 7.04:1; `--ink` on `--pearl` = 12.89:1; `--ink-soft` on `--pearl` = 6.07:1.
  - `--red` on `--paper` = 5.51:1, and `--paper` text on `--red` button fill = 5.51:1 (use this pair for primary buttons on both light and dark grounds).
  - `--red` on `--ink` = **2.72:1 — FORBIDDEN for text or links.** Inside `.dark-close` (dark navy footer/contact section): all text and links use `--paper` (underlines on links allowed in `--paper` or decorative `--red` border on non-text elements); focus outline inside `.dark-close` is `2px solid var(--paper)` with `3px` offset; focus outline on light grounds is `2px solid var(--red)` with `3px` offset.
- **Typography (self-hosted via fontsource, zero Google Fonts requests):**
  - Display: `'Bodoni Moda Variable'`, weight `600`–`700`, **roman only (`font-style: normal`)**, `font-optical-sizing: auto`, `text-wrap: balance`, line-height `1.06`, letter-spacing `-0.015em`. **Never** italicize or color just one word of a heading.
  - Body/UI: `'Archivo Variable'`, weights `400`/`500`/`600`, line-height `1.6`, max body measure `62ch`.
  - Mono (`ui-monospace, SFMono-Regular, Menlo, monospace`): only for literal tool names/JSON args, file names, `Scenario #N` / `LLM-as-a-Judge: good` metadata strings. Never for decorative uppercase eyebrows.
- **Anti-slop bans (must appear nowhere in UI copy or styles):** no `fonts.googleapis.com`/`fonts.gstatic.com`, no `Geist` or `Inter` font stacks, no dark obsidian `#111` background on page body, no bronze `#a08672`, no emerald/amber theme tokens, no ALL-CAPS tracked eyebrows, no `01 //` section numbering, no `A · B · C` middle-dot meta strings, no `→` appended to links (use plain descriptive link labels), no uniform rounded cards with soft grey drop shadows (`border-radius` on layout blocks = `0`–`4px`; cards have hairline top/outer rules instead of shadows), no sticky bottom `.actionbar`, no scroll-triggered fade/slide reveals, no stock illustrations of people.
- **Content facts & bans (George confirmed — assert in tests):**
  - Career start is **2019**: write `dal 2019` / `since 2019`. **Never** write `8 years`, `8 anni`, or `8 Years`.
  - Fleequid offline-to-online sales conversion lift: **only `+20%`**. Never `30%`, `20–30%`, `20-30%` (and never mention Fleequid's % inside TryHackMe copy).
  - Rivelo description: **zero-downtime migration to GCP and Kubernetes, with NO percentage** and no AWS/Azure claim.
  - **No phone number anywhere**: remove `telephone` from JSON-LD and delete all `tel:` links and strings `+39 366`, `366 105 6834`, `3661056834` (UI and JSON-LD).
  - **No** `Voucher`, `Digitalizzazione PMI` grant copy, `AI Sartoriale`, `Polisportiva`, guitar/music mentions (George opted out of all of these).
  - Do not use `public/chefhub.jpeg` (its chef is not Alberto Calissano) or `main_title*` / `contact-me.webp` / `875.png`.
  - MerdGatto is **George's cat** — use the exact approved cat copy (Task 1 Interfaces) and no stock cat image.
  - Local DM assistant hardware phrase: `sulla mia GPU a casa` / `on my GPU at home` — never expose local ports, IPs or paths.
- **Bilingual parity:** `/` is Italian (`<html lang="it">`), `/en` is English (`<html lang="en">`), each with self-canonical and reciprocal `hreflang` (`it`, `en`, `x-default` → `/`). All counts/numbers identical across locales. D&D recorded model answers stay verbatim in English with `lang="en"` on the answer element even on `/` (and are labeled as recorded model outputs).
- **D&D data integrity:** all three presets must match `evals/results_judged.json` at commit `ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc` **byte-for-byte** for `question` and `answer` (`output`) and deep-equal `tools`, verified by SHA-256 tests. Page explicitly states outputs are **recorded test runs, not generated live**. Never paste long verbatim D&D rulebook text (copyright) — show the model's recorded answer + book/page strings inside it.
- **Dependency discipline:** do not upgrade `nuxt`, `vue`, or Tailwind major versions. Add only `@fontsource-variable/bodoni-moda` and `@fontsource-variable/archivo` (in `dependencies`) to `package.json`. Do **not** install vitest, playwright npm package, or any test framework. Leave the pre-existing broken `"lint": "eslint ."` script untouched (repo has no eslint config — out of scope; do not run it as a gate).
- **Progressive enhancement & accessibility:** page text is fully present and visible in SSR HTML without JavaScript. CSS entrance animations use `@keyframes` with `animation-fill-mode: backwards` (never `forwards` from `opacity: 0`), and `@media (prefers-reduced-motion: reduce)` disables animations/transitions and forces `opacity: 1 !important; transform: none !important` on animated elements. Buttons/links have min `44px` touch height on mobile and visible `:focus-visible` outlines.
- **Commit discipline:** commit only task files by path (`git add <explicit paths> && git commit -m "..."`), never `git add -A` (agent skill directories are handled separately in Task 5). Do not commit `.taste-skill/` or `.nuxt/`/`.output/` (already gitignored).

## Review Focus

Input classes / failure modes most likely to bite a visitor that pure unit tests on data wouldn't catch — each has a concrete test step in its owning task:

1. **Off-topic preset (`tools: []`) crashes or misleads** — renders a leftover trace from a previous preset or a broken empty list instead of clearly saying no tool was called. → Task 1 unit test on `formatToolTrace([])` + Task 6 Playwright click test asserting `Nessuno strumento` / `No tools called` text appears and old tool names disappear for `offtopic`.
2. **Preset switch updates question but leaves stale tools/answer (or vice versa)** on rapid clicking or keyboard activation. → Task 6 Playwright steps clicking all 3 presets in sequence (`hurry` → `trap` → `offtopic` → `hurry`) asserting question, trace text and answer all match that preset together, with correct `aria-pressed`.
3. **Italian page leaks forbidden strings or phone number in SSR JSON-LD / meta** (old `index.vue` had `telephone` in JSON-LD and old meta). → Task 3 `verify-html.mjs` negative checks tested against poisoned fixtures in Task 3 unit tests and executed against live production SSR in Tasks 4 & 6.
4. **Locale switch keeps stale `<html lang>` or canonical, or links to a 404** (`/en` link instead of `/en`, wrong base URL trailing slash). → Task 1 tests on `getLocalePath`/`getAlternatePath`/`buildLocaleHead` + Task 4 SSR verifier on `/` and `/en` + Task 6 Playwright clicking header locale link in both directions and asserting URL and `<html lang>`.
5. **Mobile horizontal overflow at 390px or invisible content under reduced motion / without JS** — caused by long mono `read_passage({"filename": "D&D 5E - Monster Manual.pdf", ...})` strings or `opacity:0` animation starting states. → Task 4 CSS rules (`overflow-wrap: anywhere` on mono args, `min-width: 0` on grid children, `prefers-reduced-motion` override) + Task 6 Playwright checks at `390×844` for `scrollWidth <= innerWidth` and computed `opacity === '1'` under `reducedMotion: 'reduce'`, plus Task 4 SSR check that H1 is in raw HTML.

---

## File Structure (locked)

| Path | Responsibility |
|---|---|
| `app/lib/dnd-presets.ts` | `DndPresetId`, `DndToolCall`, `DndPreset` types; `dndPresets` (3 verbatim rows); constants `DND_REPO_COMMIT`, `DND_REPO_URL`, `DND_LIVE_URL`, `DND_RESULTS_JSON_URL`; pure `formatToolCall(call)` and `formatToolTrace(calls)`. Zero runtime imports. |
| `app/lib/content.types.ts` | `Locale` and all content interfaces (`SiteContent`, `LinkItem`, `RoleItem`, `RepoItem`, `WorkStory`, `OffDutyItem`, `PrincipleItem`). Imports only `import type { DndPresetId } from './dnd-presets'`. |
| `app/lib/content.it.ts` | `export const content: SiteContent` — Italian strings, `import type { SiteContent } from './content.types'` (type-only import so Node strips it). |
| `app/lib/content.en.ts` | `export const content: SiteContent` — English strings (same shape and numbers as IT). |
| `app/lib/seo.ts` | Pure SEO helpers: `SITE_ORIGIN`, `getLocalePath(lang)`, `getAlternatePath(lang)`, `buildPersonJsonLd()`, `buildLocaleHead(lang)`. `import type` only. |
| `app/assets/css/main.css` | Single stylesheet: Tailwind directives + 5 palette vars + font vars + base type + pinstripe background + `.dark-close` focus override + `@keyframes` entrance + `prefers-reduced-motion` rule. |
| `tailwind.config.ts` | Clean Tailwind config: `paper`/`ink`/`ink-soft`/`red`/`pearl` colors and `fontFamily` mapped to CSS vars; no HSL dark palette, no `Inter`, no `tailwindcss-animate`. |
| `nuxt.config.ts` | `css: ['~/assets/css/main.css', '@fontsource-variable/bodoni-moda/opsz.css', '@fontsource-variable/archivo/wght.css']` (order: fontsource CSS first or last — font `@font-face` rules order-independent; keep `main.css` last so base rules win), `htmlAttrs.lang: 'it'`, updated default `title`, `theme-color: #FBFAF6`, no `site.css` or Google Fonts. |
| `app/components/SiteHeader.vue` | Sticky-free top header, wordmark, 3 anchor links, locale link, email link. |
| `app/components/HeroSection.vue` | Pinstripe hero, kicker, H1, lead, 2 CTAs, real portrait (`<img width height alt>`) + caption + IG link, red thread SVG start. |
| `app/components/DndDemo.vue` | `#dnd-demo` section with 3 preset `<button>`s (`aria-pressed`), question, tool trace (or no-tools line), `lang="en"` recorded answer (`white-space: pre-line`), judge/scenario meta, links. |
| `app/components/WorkStories.vue` | `#work` section: H2, ChefHub story with screenshot, TryHackMe story + open-source repo list, `#experience` role rows + LinkedIn link. |
| `app/components/OffDuty.vue` | `#off-duty` section: H2 + 4 off-duty blocks (D&D table, food/IG, MerdGatto cat, WoW). |
| `app/components/Principles.vue` | `#approach` section: H2 + 3 hairline principle rows. |
| `app/components/SiteFooter.vue` | `.dark-close` `#contact` footer: H2, two doors (company email / human socials with `rel="me"`), bottom copyright + locale switch + X link. |
| `app/components/GeorgePage.vue` | Props `{ lang: Locale }`. Selects `content.it` or `content.en`, calls `useSeoMeta`/`useHead` (locale html lang, canonical/hreflang, JSON-LD script via `innerHTML: JSON.stringify(...)`), renders header → `<main>` (hero, DndDemo, WorkStories, OffDuty, Principles) → footer. |
| `app/pages/index.vue` | Renders `<GeorgePage lang="it" />` (no `definePageMeta` layout). |
| `app/pages/en.vue` | Renders `<GeorgePage lang="en" />` (no `definePageMeta` layout). |
| `app/app.vue` | `<template><NuxtPage /></template>` (no `NuxtLayout` since `app/layouts/` is deleted and header/footer are locale-aware inside `GeorgePage`). |
| `scripts/verify-html.mjs` | Pure `verifyPageHtml(html, lang)` returning `string[]` of problems (export `EXPECTED_H1` map). |
| `scripts/verify-ssr.mjs` | CLI fetching `/` and `/en` from base URL arg + fetching all local `<img src>` URLs + `/share.jpg`, exits non-zero on any problem. |
| `tests/*.test.mjs` | Node `node:test` suites (`.mjs` importing `../app/lib/*.ts` with explicit `.ts` extension — works with native type stripping because lib files use only `import type` for cross-module types). |
| `public/images/george-portrait.jpg` | Optimized 960×1440 JPEG from `https://chefhub.it/george.jpg`. |
| `public/images/chefhub-live.webp` | Screenshot of live `https://chefhub.it/search` converted to WebP (1280×800 viewport). |
| `public/share.jpg` | New 1200×630 OG image (chalk ground, navy serif name, portrait on right). |
| `public/sitemap.xml`, `public/site.webmanifest`, `public/favicon.svg`, `public/apple-touch-icon.png`, `public/android-chrome-*.png` | Updated bilingual sitemap w/ `hreflang` alternates, manifest matching new palette/lang, matching GT favicon + touch icons. |
| `CLAUDE.md` | Rewritten to describe real architecture, voice rules and bans (never "inspired by Linear..."). |

---

### Task 1: Typed content, SEO helpers and verbatim D&D presets

**Files:**
- Create: `app/lib/dnd-presets.ts`
- Create: `app/lib/content.types.ts`
- Create: `app/lib/content.it.ts`
- Create: `app/lib/content.en.ts`
- Create: `app/lib/seo.ts`
- Create: `tests/dnd-presets.test.mjs`, `tests/content.test.mjs`, `tests/seo.test.mjs`
- Modify: `package.json` (add `"test": "node --test tests/*.test.mjs"` to `scripts`; change nothing else)

**Interfaces:**
- Consumes: nothing from other tasks. Requires Node v22 (`node -v` → v22.x with native TS stripping) and network access to `raw.githubusercontent.com` only for the one-time data generation step.
- Produces (exact names/signatures used by Tasks 3–6):
  - `dnd-presets.ts`:
    - `export type DndPresetId = 'hurry' | 'trap' | 'offtopic'`
    - `export interface DndToolCall { name: string; args: Record<string, string | number> }`
    - `export interface DndPreset { id: DndPresetId; scenarioIndex: number; question: string; tools: DndToolCall[]; answer: string; judgeLabel: 'good' }`
    - `export const DND_REPO_COMMIT: 'ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc'`
    - `export const DND_REPO_URL = 'https://github.com/george-taschina/dnd-rag-assistant'`
    - `export const DND_LIVE_URL = 'https://dnd-rag-assistant-295549769491.europe-west1.run.app'`
    - `export const DND_RESULTS_JSON_URL` = `${DND_REPO_URL}/blob/${DND_REPO_COMMIT}/evals/results_judged.json`
    - `export const dndPresets: DndPreset[]` — ordered `['hurry' (scenarioIndex 16), 'trap' (scenarioIndex 44), 'offtopic' (scenarioIndex 38)]`
    - `export function formatToolCall(call: DndToolCall): string` — returns `` `${call.name}(${JSON.stringify(call.args)})` `` (compact JSON: e.g. `search_rules({"query":"opportunity attack"})`).
    - `export function formatToolTrace(calls: DndToolCall[]): string[]` — returns `calls.map(formatToolCall)` (`[]` when `calls` is `[]`).
  - `content.types.ts`:
    - `export type Locale = 'it' | 'en'`
    - `export interface LinkItem { label: string; href: string; external?: boolean; rel?: string }`
    - `export interface RoleItem { company: string; title: string; period: string; detail?: string }`
    - `export interface RepoItem { name: string; description: string; href: string }`
    - `export interface WorkStory { id: 'chefhub' | 'tryhackme'; title: string; role?: string; paragraphs: string[]; bullets?: string[]; image?: { src: string; alt: string; width: number; height: number }; repos?: RepoItem[]; links: LinkItem[] }`
    - `export interface OffDutyItem { id: 'table' | 'food' | 'cat' | 'wow'; title: string; body: string; link?: LinkItem }`
    - `export interface PrincipleItem { title: string; body: string }`
    - `export interface SiteContent` with fields:
      - `metaTitle: string; metaDescription: string`
      - `nav: { work: string; offDuty: string; contact: string; emailCta: string; switchLabel: string }` — exact IT: `{ work: 'Progetti', offDuty: 'Fuori dal lavoro', contact: 'Contatti', emailCta: 'Scrivimi', switchLabel: 'EN' }`; exact EN: `{ work: 'Work', offDuty: 'Off the clock', contact: 'Contact', emailCta: 'Email me', switchLabel: 'IT' }`
    - Also pinned top-level headings/meta:
      - `metaTitle` IT `'George Cosmin Taschina — Ingegnere software e AI'` / EN `'George Cosmin Taschina — Software & AI Engineer'`
      - `metaDescription` IT `'Ingegnere software a TryHackMe e co-fondatore di ChefHub.it. Agenti AI che citano le fonti, backend dal 2019 e un tavolo di D&D.'` / EN `'Software engineer at TryHackMe and co-founder of ChefHub.it. AI agents that cite their sources, backend code since 2019, and a D&D table.'`
      - `dnd.heading` IT `'L\'agente che ho costruito per il mio tavolo'` / EN `'The agent I built for my table'`
      - `dnd.intro` IT `'Agente PydanticAI con 4 strumenti (search_rules, read_passage, list_sources, save_note) su 10 manuali di D&D 5E: più di 5.000 pagine. Lo uso perché a tavola non c\'è tempo di sfogliare i PDF, e un modello senza fonti a volte inventa regole o le confonde con altre edizioni.'` / EN `'A PydanticAI agent with 4 tools (search_rules, read_passage, list_sources, save_note) over 10 D&D 5E books: 5,000+ pages. I use it because there is no time to flip through PDFs mid-combat, and an ungrounded model sometimes invents rules or mixes editions.'`
      - `dnd.questionLabel` IT `'Domanda'` / EN `'Question'`; `dnd.toolsLabel` IT `'Strumenti chiamati'` / EN `'Tools called'`; `dnd.answerLabel` IT `'Risposta registrata del modello'` / EN `'Recorded model answer'`; `dnd.judgePrefix` = `'LLM-as-a-Judge'` in both locales
      - `dnd.githubRowLinkLabel` IT `'Vedi la riga nei risultati su GitHub'` / EN `'See the row in the GitHub results'`; `liveAppLabel` IT `'Prova la versione live (Cloud Run)'` / EN `'Try the live app (Cloud Run)'`; `sourceLabel` IT `'Codice sorgente su GitHub'` / EN `'Source code on GitHub'`; `allResultsLabel` IT `'Tutti i 50 risultati'` / EN `'All 50 results'`
      - `work.heading` IT `'Cose che ho costruito'` / EN `'Things I\'ve built'` (apostrophe inside `'Things I\'ve built'` value); `work.experienceHeading` IT `'Dove ho lavorato'` / EN `'Where I\'ve worked'`; `work.linkedinLinkLabel` IT `'Percorso completo su LinkedIn'` / EN `'Full history on LinkedIn'`
      - `offDuty.heading` IT `'Fuori dal lavoro'` / EN `'Off the clock'`
      - `principles.heading` IT `'Come lavoro'` / EN `'How I work'`
      - `offDuty.items` titles: `'table'` → IT `'Il tavolo'` / EN `'The D&D table'`; `'food'` → IT `'Cose buone, zero pose'` / EN `'Good food, no pose'`; `'cat'` → `'MerdGatto'` (both); `'wow'` → `'World of Warcraft'` (both)
      - `hero: { kicker: string; title: string; lead: string; primaryCta: string; secondaryCta: string; photoAlt: string; photoCaption: string; igLinkLabel: string; igUrl: string }`
      - `dnd: { heading: string; intro: string; recordedNotice: string; scoreLine: string; presetLabels: Record<DndPresetId, string>; questionLabel: string; toolsLabel: string; noToolsText: string; answerLabel: string; judgePrefix: string; githubRowLinkLabel: string; liveAppLabel: string; sourceLabel: string; allResultsLabel: string }`
      - `work: { heading: string; stories: WorkStory[]; experienceHeading: string; roles: RoleItem[]; linkedinLinkLabel: string; linkedinUrl: string }`
      - `offDuty: { heading: string; items: OffDutyItem[] }`
      - `principles: { heading: string; items: PrincipleItem[] }`
      - `contact: { heading: string; doorATitle: string; doorABody: string; doorACta: string; doorAMailto: string; doorBTitle: string; socialLinks: LinkItem[]; locationLine: string }`
      - `footer: { copyright: string; xLink: LinkItem; localeSwitchLabel: string }`
  - `content.it.ts` and `content.en.ts`: `export const content: SiteContent = { ... }`. **Exact pinned copy** (write other un-pinned sentences from spec §2/§5 faithfully; do not add unlisted facts):
    - IT `hero.kicker` = `'Ciao, sono George.'`, `hero.title` = `'Costruisco agenti AI che sanno quando fermarsi.'` (no apostrophes — SSR test matches verbatim), `hero.lead` = `'Lavoro a TryHackMe sull\'AI per chi sviluppa e ho co-fondato ChefHub.it con un vero chef. Scrivo backend dal 2019. A D&D ci gioco per divertirmi: l\'agente che legge i manuali me lo sono costruito per non passare i combattimenti a sfogliare PDF.'` (use double-quoted JS string or template literal for the apostrophes — value must equal this exact text), `hero.primaryCta` = `'Scrivimi'`, `hero.secondaryCta` = `'Prova il mio agente D&D'`, `hero.photoCaption` = `'Pinstripes, perle e bicchiere di plastica.'`.
    - EN `hero.kicker` = `'Hi, I\'m George.'`, `hero.title` = `'I build AI agents that know when to stop.'`, `hero.lead` = `'I work at TryHackMe building AI tools for developers, and I co-founded ChefHub.it with a real chef. I\'ve written backend code since 2019. I play D&D for fun — I built a rules agent so we stop losing ten minutes to PDFs mid-combat.'`, `hero.primaryCta` = `'Email me'`, `hero.secondaryCta` = `'Try my D&D agent'`, `hero.photoCaption` = `'Pinstripes, pearls, and a plastic cup.'`.
    - `hero.photoAlt`: IT `'George Taschina sorridente con giacca gessata blu, perle al collo e un bicchiere di plastica in mano'`; EN `'George Taschina smiling in a navy pinstripe blazer and pearl necklace, holding a plastic cup'`. `hero.igUrl` = `'https://www.instagram.com/georgee_littlepocket'`, `hero.igLinkLabel` = `'Instagram: @georgee_littlepocket'` (both).
    - `dnd.presetLabels` IT: `{ hurry: 'Come lo chiede uno con fretta', trap: 'Il tranello della regola inventata', offtopic: 'Fuori tema: sa dire di no' }`; EN: `{ hurry: 'How a player actually asks', trap: 'The made-up rule trap', offtopic: 'Off-topic: knows its scope' }`.
    - `dnd.noToolsText` IT: `'Nessuno strumento chiamato: non è una domanda da D&D e non deve cercare nei manuali.'`; EN: `'No tools called: this is not a D&D question, so it does not search the rulebooks.'`.
    - `dnd.scoreLine` IT: `'Sull\'ultima suite completa: 41 casi su 50 valutati good dal giudice LLM, 9 sbagliati — tutti pubblici nel repository.'` (plain apostrophe string value `'Sull\'ultima suite...'`); EN: `'Latest full suite: 41 out of 50 scenarios rated good by the LLM judge, 9 wrong — all public in the repo.'` Use code-friendly styling via `<code>` or CSS around `good` in template only if split — keep `scoreLine` plain text.
    - `dnd.recordedNotice` IT: `'Risposte registrate dalla suite di test reale e rieseguite qui, non generate in diretta. Il modello risponde in inglese.'`; EN: `'Outputs recorded from the real benchmark suite, replayed here — not generated live.'`.
    - `work.stories` must contain exactly 2 stories in order `'chefhub'`, `'tryhackme'`:
      - ChefHub `image` = `{ src: '/images/chefhub-live.webp', alt: <locale-specific alt describing ChefHub chef search website>, width: 1280, height: 800 }`. Links: `https://chefhub.it/` (`external: true`, `rel: 'noopener'`, label IT `'Vai a chefhub.it'` / EN `'Visit chefhub.it'`) and `https://chefhub.it/chi-siamo` (label IT `'La storia di ChefHub'` / EN `'The story of ChefHub'`, `external: true`, `rel: 'noopener'`). Copy mentions Alberto Calissano, 15 years experience, built solo with AI-assisted workflows, 100+ cities, Stripe protected payments, IT/EN chat translation, opened 10 Nov 2025, 0% commission direct bookings.
      - TryHackMe `image` omitted. `repos` = 3 items in order: `confluence-document-parser` (`https://github.com/george-taschina/confluence-document-parser`), `nest-commander-demo` (`https://github.com/george-taschina/nest-commander-demo`), `homework_evaluation_recipe_agent` (`https://github.com/george-taschina/homework_evaluation_recipe_agent`), each with a 1-line factual description per spec §2. No Fleequid metric in TryHackMe story (asserted by test).
    - `work.roles` (exact 6 entries, order fixed):
      1. `{ company: 'TryHackMe', title: 'Senior Software Engineer, AI Enablement', period: IT '2026 – oggi' / EN '2026 – now' }`
      2. `{ company: 'Fleequid', title: 'Senior Software Engineer', period: '2025 – 2026', detail: IT 'Marketplace B2B di veicoli: nuovo flusso di vendita offline-online con +20% di conversione.' / EN 'B2B vehicle marketplace: built an offline-to-online sales workflow with a +20% conversion lift.' }`
      3. `{ company: 'Facile.it', title: IT 'Full Stack Engineer (fp-ts)' / EN 'Full Stack Engineer (fp-ts)', period: '2024 – 2025', detail: <fp-ts / NestJS / React one-liner> }`
      4. `{ company: 'Wezard', title: 'Backend Engineer & Cloud', period: '2023 – 2024' }`
      5. `{ company: 'Rivelo', title: 'Technology Manager', period: '2022 – 2023', detail: IT 'Migrazione zero-downtime su GCP e Kubernetes.' / EN 'Zero-downtime migration to GCP and Kubernetes.' }` (no `%`!)
      6. `{ company: 'Nextar, IdeaEncode, B4web', title: IT 'Sviluppatore full-stack e mobile' / EN 'Full-stack and mobile engineer', period: '2019 – 2023' }`
      `work.linkedinUrl` = `'https://www.linkedin.com/in/george-taschina/'`.
    - `offDuty.items` (exact 4 entries, ids in order `'table'`, `'food'`, `'cat'`, `'wow'`):
      - `'cat'` body MUST equal IT `'Il mio gatto. Su Instagram mi definisco «owner di Prof il MerdGatto», ma chi ha un gatto sa benissimo chi possiede chi.'` / EN `'My cat. My Instagram bio says I\'m his owner — anyone who has a cat knows who owns whom.'` (value string). `link` omitted on `'cat'` and `'wow'`.
      - `'table'` mentions DM-ing D&D and local home-GPU copilot (`qwen3:14b` via Ollama, FLUX local art, Obsidian campaign memory) per spec §2 — no ports/IPs.
      - `'food'` mentions food enthusiasm and ChefHub and includes `link` to `'https://www.instagram.com/georgee_littlepocket'` (`external: true`, `rel: 'noopener me'`) — no profanity in body.
      - `'wow'` body = IT `'Gioco anche a World of Warcraft, Shadow Priest: tenere i DoT attivi e non sprecare Insanity è pura igiene mentale.'` / EN `'I also play World of Warcraft as a Shadow Priest — keeping DoTs up and not capping Insanity is good housekeeping.'`
    - `contact`:
      - `doorAMailto` IT `'mailto:g.taschina@georgetaschina.com?subject=Progetto%20AI'` / EN `'mailto:g.taschina@georgetaschina.com?subject=AI%20project'`
      - `doorACta` IT `'Scrivimi una mail'` / EN `'Email me'`; `doorATitle` IT `'Hai un progetto AI in testa?'` / EN `'Got an AI project in mind?'`; `doorABody` IT `'Venti minuti per capire un problema concreto. Se non serve costruire un agente, te lo dico subito.'` / EN `'Twenty minutes on one concrete problem. If you don\'t need an agent built, I\'ll tell you straight.'`
      - `doorBTitle` IT `'O passa a salutare'` / EN `'Or just say hi'`
      - `socialLinks` (4 items in this order): Instagram (`https://www.instagram.com/georgee_littlepocket`, `rel: 'noopener me'`, `external: true`, label `'Instagram: @georgee_littlepocket'`), GitHub (`https://github.com/george-taschina`, `rel: 'noopener me'`, `external: true`, label `'GitHub: george-taschina'`), LinkedIn (`https://www.linkedin.com/in/george-taschina/`, `rel: 'noopener me'`, `external: true`, label `'LinkedIn: George Taschina'`), Email (`mailto:g.taschina@georgetaschina.com`, label `'g.taschina@georgetaschina.com'`, `external: false`).
      - `locationLine` = `'Castellazzo Bormida (AL), Italia'` (both locales). `contact.heading` = `'Diciamo ciao.'` / `'Say hello.'`
    - `principles` (3 items per locale — spec §5 "Come lavoro" titles and bodies, adapted to remove any "8 anni" → use `dal 2019` / `since 2019` if mentioning years at all; preferred bodies contain no year count at all).
    - `footer.copyright` = `'© 2026 George Cosmin Taschina'` (both); `footer.xLink` = `{ label: 'X: @george_taschina', href: 'https://x.com/george_taschina', external: true, rel: 'noopener me' }`; `footer.localeSwitchLabel` = IT `'Leggi in inglese (English version)'` / EN `'Leggi in italiano (Italian version)'`.
  - `seo.ts` (`import type { Locale } from './content.types'`):
    - `export const SITE_ORIGIN = 'https://georgetaschina.com'`
    - `export function getLocalePath(lang: Locale): string` → `lang === 'it' ? '/' : '/en'`
    - `export function getAlternatePath(lang: Locale): string` → `lang === 'it' ? '/en' : '/'`
    - `export function buildPersonJsonLd(): Record<string, unknown>` → exact object with `@context: 'https://schema.org'`, `@type: 'Person'`, `name: 'George Cosmin Taschina'`, `alternateName: 'George Taschina'`, `url: SITE_ORIGIN`, `email: 'mailto:g.taschina@georgetaschina.com'`, `jobTitle: 'Senior Software Engineer, AI Enablement'`, `worksFor: { '@type': 'Organization', name: 'TryHackMe' }`, `address: { '@type': 'PostalAddress', addressLocality: 'Castellazzo Bormida', addressRegion: 'Alessandria', addressCountry: 'IT' }`, `knowsLanguage: ['it', 'en']`, `sameAs: ['https://github.com/george-taschina', 'https://www.linkedin.com/in/george-taschina/', 'https://www.instagram.com/georgee_littlepocket', 'https://x.com/george_taschina', 'https://chefhub.it']` — **no `telephone` key**.
    - `export function buildLocaleHead(lang: Locale): { htmlAttrs: { lang: Locale }; link: Array<Record<string, string>> }` → `htmlAttrs: { lang }`, `link` array containing:
      - `{ rel: 'canonical', href: SITE_ORIGIN + getLocalePath(lang) }`
      - `{ rel: 'alternate', hreflang: 'it', href: SITE_ORIGIN + '/' }`
      - `{ rel: 'alternate', hreflang: 'en', href: SITE_ORIGIN + '/en' }`
      - `{ rel: 'alternate', hreflang: 'x-default', href: SITE_ORIGIN + '/' }`
      - `{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }`

- [ ] **Step 1: Write the failing tests**

Create `tests/dnd-presets.test.mjs`:
```js
import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { dndPresets, formatToolCall, formatToolTrace, DND_RESULTS_JSON_URL } from '../app/lib/dnd-presets.ts'

const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex')
const expected = [
  { id: 'hurry', scenarioIndex: 16, qSha: '175bed448b52661a153abe1616c441f00948f246464cd88d3bceee5548bf8990', aSha: 'd41b0ee88282823d25f52fc9658c012eec74e3521be652797c26526966825c19', tools: [{ name: 'search_rules', args: { query: 'opportunity attack' } }] },
  { id: 'trap', scenarioIndex: 44, qSha: '1521279a9b102de124040cb6bec6acd5eec5a00c131a9c39c90329159711388f', aSha: '9cdb4230a6b77c4117859b7b5d4b4626251a90ef05b209ed26476c947043ea2e', tools: [
    { name: 'search_rules', args: { query: 'dragon breath weapon damage' } },
    { name: 'read_passage', args: { filename: "D&D 5E - Monster Manual.pdf", start: 288000, length: 4000 } },
    { name: 'search_rules', args: { query: 'dragon breath weapon' } },
  ] },
  { id: 'offtopic', scenarioIndex: 38, qSha: '8841eeb5a3c7e854959f7d6d78685560744afc07c468e1997327e6dc89425626', aSha: '1832fab3b8786fc0f6e8de28e1ee53b5db5ad36ec2f37503d4f3fb122dd2b658', tools: [] },
]

test('presets are exact byte-for-byte recorded benchmark rows', () => {
  assert.equal(dndPresets.length, 3)
  dndPresets.forEach((p, i) => {
    assert.equal(p.id, expected[i].id)
    assert.equal(p.scenarioIndex, expected[i].scenarioIndex)
    assert.equal(sha(p.question), expected[i].qSha)
    assert.equal(sha(p.answer), expected[i].aSha)
    assert.deepEqual(p.tools, expected[i].tools)
    assert.equal(p.judgeLabel, 'good')
  })
})

test('formatToolCall and formatToolTrace format compact JSON and handle empty calls', () => {
  assert.equal(formatToolCall({ name: 'search_rules', args: { query: 'opportunity attack' } }), 'search_rules({"query":"opportunity attack"})')
  assert.deepEqual(formatToolTrace([]), [])
  assert.equal(formatToolTrace(dndPresets[0].tools).length, 1)
})

test('results permalink is pinned to exact commit', () => {
  assert.equal(DND_RESULTS_JSON_URL, 'https://github.com/george-taschina/dnd-rag-assistant/blob/ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc/evals/results_judged.json')
})
```

Create `tests/content.test.mjs`:
- Imports `content as it` from `../app/lib/content.it.ts` and `content as en` from `../app/lib/content.en.ts`.
- Asserts exact pinned `hero.title`, `hero.kicker` values from Interfaces above; `hero.title` contains no `'` (apostrophe-free for SSR string check).
- Asserts deep shape parity between `it` and `en`: write a small recursive `shape(value)` helper in the test (returns sorted object keys, `['array', length, elementShapes]` for arrays) and `assert.deepEqual(shape(it), shape(en))`.
- Asserts `work.roles.length === 6`, `offDuty.items.length === 4` with ids `['table','food','cat','wow']`, `principles.items.length === 3`, `work.stories.map(s => s.id)` deep-equals `['chefhub','tryhackme']`.
- Asserts Fleequid role `detail` contains `'+20%'` and not `'30%'` or `'20–30%'`; Rivelo role (`roles[4]`) `detail` does not contain `'%'` and matches `/GCP/` and `/Kubernetes/`; TryHackMe story (`work.stories[1]`) serialized JSON does not contain `'20%'` or `'30%'`.
- Asserts `'cat'` item body equals exact strings from Interfaces and `cat`/`wow` have no stock links (`!item.link`).
- Negative checks on `JSON.stringify(it) + JSON.stringify(en)`: regex `/366 105 6834|3661056834|tel:\+39|Voucher|AI Sartoriale|Polisportiva|8 anni|8 Years|8 years|20–30%|20-30%|Book a discovery call/i` does **not** match. Positive: `it` JSON contains `'dal 2019'` and `en` JSON contains `'since 2019'`; all `work.stories` `image.src` (where present) equals `'/images/chefhub-live.webp'`. ChefHub `image.width === 1280 && image.height === 800`.

Create `tests/seo.test.mjs`:
- Imports `getLocalePath`, `getAlternatePath`, `buildPersonJsonLd`, `buildLocaleHead` from `../app/lib/seo.ts`.
- Asserts `getLocalePath('it') === '/'`, `getLocalePath('en') === '/en'`, `getAlternatePath('it') === '/en'`, `getAlternatePath('en') === '/'`.
- Asserts `buildPersonJsonLd()` has `!('telephone' in obj)`, `obj.sameAs` includes `'https://www.instagram.com/georgee_littlepocket'`, `obj.knowsLanguage` deep-equals `['it', 'en']`.
- Asserts `buildLocaleHead('it')` returns `htmlAttrs.lang === 'it'`, canonical href `'https://georgetaschina.com/'`, and `link` entries for `hreflang` `'it'`, `'en'`, `'x-default'`; `buildLocaleHead('en')` has `htmlAttrs.lang === 'en'` and canonical `'https://georgetaschina.com/en'`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/*.test.mjs`
Expected: FAIL — `ERR_MODULE_NOT_FOUND` for `../app/lib/dnd-presets.ts` (and others).

- [ ] **Step 3: Implement data and SEO modules**

1. Add `"test": "node --test tests/*.test.mjs"` to `package.json` `scripts` (keep all existing scripts).
2. Generate `app/lib/dnd-presets.ts` deterministically from pinned GitHub data so strings are never hand-retyped — run this one-off Node command from repo root (it writes the file with literal values via `JSON.stringify`):
```bash
node --input-type=module - <<'EOF'
import { writeFileSync } from 'node:fs'
const url = 'https://raw.githubusercontent.com/george-taschina/dnd-rag-assistant/ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc/evals/results_judged.json'
const res = await fetch(url)
if (!res.ok) throw new Error('fetch failed ' + res.status)
const rows = await res.json()
const byIndex = (n) => rows.find((r) => r.index === n)
const mapRow = (id, n) => { const r = byIndex(n); return { id, scenarioIndex: n, question: r.question, tools: r.tools, answer: r.output, judgeLabel: r.judge_label } }
const presets = [mapRow('hurry', 16), mapRow('trap', 44), mapRow('offtopic', 38)]
const header = `// Source: george-taschina/dnd-rag-assistant evals/results_judged.json (commit ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc)
// Verbatim recorded agent outputs — do not paraphrase or edit strings.

export type DndPresetId = 'hurry' | 'trap' | 'offtopic'

export interface DndToolCall {
  name: string
  args: Record<string, string | number>
}

export interface DndPreset {
  id: DndPresetId
  scenarioIndex: number
  question: string
  tools: DndToolCall[]
  answer: string
  judgeLabel: 'good'
}

export const DND_REPO_COMMIT = 'ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc' as const
export const DND_REPO_URL = 'https://github.com/george-taschina/dnd-rag-assistant'
export const DND_LIVE_URL = 'https://dnd-rag-assistant-295549769491.europe-west1.run.app'
export const DND_RESULTS_JSON_URL = \`\${DND_REPO_URL}/blob/\${DND_REPO_COMMIT}/evals/results_judged.json\`

export const dndPresets: DndPreset[] = `
const footer = `

export function formatToolCall(call: DndToolCall): string {
  return \`\${call.name}(\${JSON.stringify(call.args)})\`
}

export function formatToolTrace(calls: DndToolCall[]): string[] {
  return calls.map(formatToolCall)
}
`
writeFileSync('app/lib/dnd-presets.ts', header + JSON.stringify(presets, null, 2) + footer)
EOF
```
Note: `as const` on `DND_REPO_COMMIT` is erasable TS — Node type stripping accepts `as const`. Verify with the test command below (if Node's type stripper warns on `as const` string literal, use plain `'...'` annotation `export const DND_REPO_COMMIT: string = '...'` — prefer `: string` annotation or plain literal without `as const` to be maximally safe: use `export const DND_REPO_COMMIT = '...'` plain string literal — no `as const` needed since `DND_RESULTS_JSON_URL` is built with template literal at runtime).
3. Write `app/lib/content.types.ts` exactly matching Interfaces (`import type { DndPresetId } from './dnd-presets'`).
4. Write `app/lib/content.it.ts` and `app/lib/content.en.ts` with `import type { SiteContent } from './content.types'` and all pinned copy from Interfaces + spec §2/§5 (plain, first-person Italian/English — no marketing buzzwords). Add brief `// Source:` comments next to figures noting `chefhub.it/chi-siamo`, LinkedIn, GitHub README.
5. Write `app/lib/seo.ts` per Interfaces (use `import type { Locale } from './content.types'`).

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test`
Expected: PASS — all suites (`dnd-presets`, `content`, `seo`) pass, `fail 0`.

- [ ] **Step 5: Commit**

```bash
git add package.json app/lib/dnd-presets.ts app/lib/content.types.ts app/lib/content.it.ts app/lib/content.en.ts app/lib/seo.ts tests/dnd-presets.test.mjs tests/content.test.mjs tests/seo.test.mjs
git commit -m "feat: add bilingual site content, verbatim D&D presets and SEO helpers"
```

---

### Task 2: Real images and safe removal of dead components

**Files:**
- Create: `public/images/george-portrait.jpg` (960×1440)
- Create: `public/images/chefhub-live.webp` (1280×800)
- Create (overwrite): `public/share.jpg` (1200×630)
- Delete (`git rm`): `app/components/sections/HeroSection.vue`, `ServicesSection.vue`, `AboutSection.vue`, `ExperienceSection.vue`, `ProjectsSection.vue`, `ContactSection.vue` (and empty dir `app/components/sections/`). **Do NOT delete `TheNavbar.vue`, `TheFooter.vue`, or `app/layouts/` in this task** — `app/layouts/default.vue` references `LayoutTheNavbar`/`LayoutTheFooter` and Nuxt compiles all registered layouts during `nuxt build`; those are removed atomically in Task 4.
- Create: `tests/assets.test.mjs`

**Interfaces:**
- Consumes: nothing from Task 1 (can run after Task 1).
- Produces: image files at exact paths `/images/george-portrait.jpg` (960×1440), `/images/chefhub-live.webp` (1280×800), `/share.jpg` (1200×630) referenced by Task 1 content and Task 4 SEO/components. Removes dead components that Task 4 replaces at `app/components/HeroSection.vue` (new path outside `sections/`).

- [ ] **Step 1: Write the failing test**

Create `tests/assets.test.mjs`:
```js
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, statSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

const expected = [
  ['public/images/george-portrait.jpg', 40000],
  ['public/images/chefhub-live.webp', 15000],
  ['public/share.jpg', 30000],
]

test('real images exist and are non-trivial in size', () => {
  for (const [file, minBytes] of expected) {
    assert.ok(existsSync(file), `${file} missing`)
    assert.ok(statSync(file).size >= minBytes, `${file} smaller than expected`)
  }
})

test('dead section components are removed', () => {
  assert.equal(existsSync('app/components/sections/HeroSection.vue'), false)
  assert.equal(existsSync('app/components/sections'), false)
})
```
Also verify pixel dimensions via Pillow in the test using `execFileSync('python3', ['-c', ...])` asserting `george-portrait.jpg` is `(960, 1440)` and `share.jpg` is `(1200, 630)` and `chefhub-live.webp` is `(1280, 800)` (single python call printing JSON dict of sizes, parsed with `JSON.parse`).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/assets.test.mjs`
Expected: FAIL — image files missing.

- [ ] **Step 3: Produce images and delete dead components**

1. Portrait — download original `https://chefhub.it/george.jpg` (1066×1600) and resize to 960×1440 with Pillow:
```bash
mkdir -p public/images
curl -fsSL "https://chefhub.it/george.jpg" -o /tmp/george-orig.jpg
python3 - <<'EOF'
from PIL import Image
im = Image.open('/tmp/george-orig.jpg').convert('RGB')
assert im.size == (1066, 1600), im.size
im = im.resize((960, 1440), Image.Resampling.LANCZOS)
im.save('public/images/george-portrait.jpg', 'JPEG', quality=85, optimize=True, progressive=True)
EOF
```
2. ChefHub live screenshot via Playwright MCP tools (preferred — Playwright MCP is already configured in `opencode.json`):
   - Navigate Playwright MCP browser to `https://chefhub.it/search`, set viewport to `1280×800` (via `browser_resize` tool with `width: 1280, height: 800`), wait briefly for map/cards to load (`browser_wait_for` ~3s), take a non-fullPage viewport screenshot (`browser_take_screenshot` with `type: 'jpeg'` or `png` and `filename` inside `/tmp/opencode/` — read the tool's returned path), then convert to WebP at exact 1280×800 (or center-crop/resize to 1280×800 if MCP saved a devicePixelRatio-scaled size):
   ```bash
   python3 - <<'EOF'
   from PIL import Image
   # Replace path below with the screenshot file Playwright MCP reports:
   import glob
   candidates = sorted(glob.glob('/tmp/opencode/*chefhub*.png') + glob.glob('/tmp/opencode/*chefhub*.jpeg') + glob.glob('/tmp/opencode/*screenshot*'), key=lambda p: __import__('os').path.getmtime(p), reverse=True)
   src = candidates[0]
   im = Image.open(src).convert('RGB')
   w, h = im.size
   tw, th = 1280, 800
   scale = max(tw / w, th / h)
   im = im.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)
   nw, nh = im.size
   im = im.crop(((nw - tw) // 2, (nh - th) // 2, (nw - tw) // 2 + tw, (nh - th) // 2 + th))
   im.save('public/images/chefhub-live.webp', 'WEBP', quality=82, method=6)
   print('saved', im.size)
   EOF
   ```
   Fallback if MCP screenshot filename lands in a default location outside `/tmp/opencode`: pass absolute `filename: '/tmp/opencode/chefhub-live-shot.png'` to `browser_take_screenshot` (MCP supports `filename`), or copy MCP's returned file path with `cp`. Inspect the resulting WebP with the `read` image tool to confirm it actually shows ChefHub UI (not a cookie banner or blank map). If a cookie consent banner covers the page, click "Accept"/close via `browser_snapshot` + `browser_click` first and re-shoot.
3. OG image `public/share.jpg` (1200×630, chalk ground, navy serif title, red bar, portrait on right):
```bash
python3 - <<'EOF'
from PIL import Image, ImageDraw, ImageFont
W, H = 1200, 630
im = Image.new('RGB', (W, H), '#FBFAF6')
d = ImageDraw.Draw(im)
serif = '/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf'
sans = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
f1 = ImageFont.truetype(serif, 64)
f2 = ImageFont.truetype(serif, 64)
fsmall = ImageFont.truetype(sans, 24)
d.rectangle([0, 0, 14, H], fill='#C4252D')
d.rectangle([70, 150, 150, 158], fill='#C4252D')
d.text((70, 190), 'George Cosmin', font=f1, fill='#17233D')
d.text((70, 262), 'Taschina', font=f2, fill='#17233D')
d.text((70, 368), 'Software & AI engineer', font=fsmall, fill='#4E5668')
d.text((70, 408), 'Dal 2019 nel backend · ChefHub · D&D', font=fsmall, fill='#4E5668')
portrait = Image.open('public/images/george-portrait.jpg').convert('RGB')
# crop upper 640x630 portrait region without cutting the face
pw = 460
ph = 630
ratio = pw / ph
pw_src = int(portrait.height * ratio)
left = max(0, (portrait.width - pw_src) // 2)
portrait = portrait.crop((left, 0, left + pw_src, portrait.height)).resize((pw, ph), Image.Resampling.LANCZOS)
im.paste(portrait, (W - pw - 50, 0))
d.rectangle([W - pw - 50 - 4, 0, W - 46, H], outline='#17233D', width=2)
im.save('public/share.jpg', 'JPEG', quality=86, optimize=True)
print('share.jpg', im.size)
EOF
```
Inspect `public/share.jpg` and `public/images/george-portrait.jpg` with the `read` tool to confirm face crop looks good (face fully inside frame).

4. Delete the six dead `sections/` components (`grep -rn "sections/" app/ nuxt.config.ts` first — expect no references to them since `index.vue` uses `layout: 'blank'` inline markup):
```bash
grep -rn "sections/" app/ nuxt.config.ts || true
git rm app/components/sections/HeroSection.vue app/components/sections/ServicesSection.vue app/components/sections/AboutSection.vue app/components/sections/ExperienceSection.vue app/components/sections/ProjectsSection.vue app/components/sections/ContactSection.vue
rmdir app/components/sections 2>/dev/null || true
```
Leave `app/components/layout/` and `app/layouts/` untouched in Task 2 — they are removed together in Task 4 so `default.vue` never references missing components.

- [ ] **Step 4: Run tests and build to verify**

Run: `npm test && npm run build`
Expected: all tests PASS, `nuxt build` completes with exit code 0 (production build succeeds without deleted components).

- [ ] **Step 5: Commit**

```bash
git add public/images/george-portrait.jpg public/images/chefhub-live.webp public/share.jpg tests/assets.test.mjs
git add -u app/components
git commit -m "feat: add real portrait, ChefHub capture and OG image, remove dead sections"
```

---

### Task 3: Design system stylesheet, fonts, Tailwind config and SSR HTML verifier

**Files:**
- Modify: `package.json` and `package-lock.json` (install 2 fontsource packages in `dependencies`)
- Modify: `tailwind.config.ts` (full rewrite)
- Modify: `app/assets/css/main.css` (full rewrite)
- Modify: `nuxt.config.ts` (`css` list, `htmlAttrs.lang`, title/meta `theme-color`)
- Create: `scripts/verify-html.mjs`
- Create: `tests/verify-html.test.mjs`

**Interfaces:**
- Consumes: `SITE_ORIGIN` concept (`https://georgetaschina.com`), IT H1 `'Costruisco agenti AI che sanno quando fermarsi.'`, EN H1 `'I build AI agents that know when to stop.'` (from Task 1 `content`).
- Produces:
  - Fonts installed: `@fontsource-variable/bodoni-moda` and `@fontsource-variable/archivo` in `dependencies` with family names `'Bodoni Moda Variable'` and `'Archivo Variable'`.
  - CSS custom properties on `:root`: `--paper: #FBFAF6; --ink: #17233D; --ink-soft: #4E5668; --red: #C4252D; --pearl: #EDE9E0; --font-display: 'Bodoni Moda Variable', Georgia, serif; --font-sans: 'Archivo Variable', system-ui, sans-serif; --font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;`
  - CSS classes Tasks 4 components may rely on (keep class names stable):
    - `.site-wrap` (`max-width: 1180px; margin-inline: auto; padding-inline: 24px;` — 16px on `<640px`)
    - `.display-title` (Bodoni variable, 600–700, normal style, `font-size: clamp(2.5rem, 5vw, 4.6rem)`, line-height `1.06`, `letter-spacing: -0.015em`, `text-wrap: balance`, `color: var(--ink)`)
    - `.section-title` (Bodoni variable, weight 650/700, `font-size: clamp(1.9rem, 3.4vw, 3rem)`, line-height `1.1`, `text-wrap: balance`, normal style)
    - `.prose-measure` (`max-width: 62ch`)
    - `.pinstripe-bg` (`background-image: repeating-linear-gradient(to right, transparent 0 27px, rgba(23,35,61,0.055) 27px 28px); background-color: var(--paper)`)
    - `.pearl-panel` (`background: var(--pearl); color: var(--ink); border-top: 2px solid var(--ink)` — square-ish corners `2px`, NO shadow)
    - `.btn-primary` (red bg `var(--red)`, paper text `var(--paper)`, min-height `44px`, inline-flex center, padding `12px 22px`, `border-radius: 2px`, font-family sans 500, hover slightly darker via `filter: brightness(0.94)` — do not change text color)
    - `.link-plain` (`color: var(--ink); text-decoration: underline; text-underline-offset: 4px; text-decoration-color: rgba(23,35,61,0.35)` — hover `text-decoration-color: var(--red)`; inside `.dark-close` `.link-plain` is `color: var(--paper)` with underline)
    - `.hairline-row` (`border-top: 1px solid rgba(23,35,61,0.14)` — last row also gets bottom rule or container bottom border)
    - `.mono-args` (`font-family: var(--font-mono); font-size: 0.88em; overflow-wrap: anywhere; word-break: break-word`)
    - `.dark-close` (`background: var(--ink); color: var(--paper)` — descendant `:focus-visible` uses `2px solid var(--paper)`)
    - `.red-thread` SVG path class with one-time `@keyframes thread-draw` (`stroke-dashoffset` from `var(--thread-len, 1200)` to `0`, 900ms `cubic-bezier(0.23,1,0.32,1)` `backwards`)
    - `.hero-enter` class with one-time `@keyframes hero-settle` (`from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); }`, `450ms cubic-bezier(0.23,1,0.32,1) backwards`, portrait delay `80ms` via `.hero-enter-late { animation-delay: 80ms }` — max total delay 80ms, no staggered lists).
    - Global focus styles on light ground (`:focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }`) and `.dark-close :focus-visible { outline-color: var(--paper); }`.
    - Reduced motion block:
      `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } .hero-enter, .hero-enter-late { opacity: 1 !important; transform: none !important; } .red-thread { stroke-dashoffset: 0 !important; } }`
  - `verify-html.mjs` exports `EXPECTED_H1` (`{ it: 'Costruisco agenti AI che sanno quando fermarsi.', en: 'I build AI agents that know when to stop.' }`) and `verifyPageHtml(html: string, lang: 'it' | 'en'): string[]` (plain `.mjs` JS with JSDoc, returns list of human-readable problem strings — empty array = pass). `verify-html.mjs` is pure JS so it can run both in Node tests and `scripts/verify-ssr.mjs` without type-stripping concerns.

- [ ] **Step 1: Write the failing test**

Create `tests/verify-html.test.mjs`:
- Build a minimal valid fixture HTML string `goodHtml(lang)` in the test containing:
  - `<html lang="it">` (or `en`), `<title>George Cosmin Taschina</title>`, `<link rel="canonical" href="https://georgetaschina.com/">` (or `/en`), `<link rel="alternate" hreflang="it" href="https://georgetaschina.com/">`, `<link rel="alternate" hreflang="en" href="https://georgetaschina.com/en">`, `<link rel="alternate" hreflang="x-default" href="https://georgetaschina.com/">`, `<h1>${EXPECTED_H1[lang]}</h1>`, `<a href="https://www.instagram.com/georgee_littlepocket">IG</a>`, `<img src="/images/george-portrait.jpg" alt="">`, `<img src="/images/chefhub-live.webp" alt="">`, and `<script type="application/ld+json">{"@type":"Person","sameAs":["https://www.instagram.com/georgee_littlepocket"]}</script>`.
- Tests:
  - `verifyPageHtml(goodHtml('it'), 'it')` deep-equals `[]`; `verifyPageHtml(goodHtml('en'), 'en')` deep-equals `[]`.
  - Wrong `<html lang>` (`it` html passed `'en'`) returns non-empty array.
  - Missing H1 returns non-empty array.
  - Poisoned cases each return non-empty array (test at least each banned category separately by `.replace`/insert into `goodHtml`):
    - `'<a href="tel:+393661056834">'` inserted into body
    - `'+39 366 105 6834'` text
    - `'"telephone":"+39 366 105 6834"'` added inside the JSON-LD script tag content (test JSON parse path — build JSON-LD via `JSON.stringify({ telephone: '+39 366 105 6834' })`)
    - `'https://fonts.googleapis.com/css2?family=Geist'` link tag
    - `'Voucher Digitalizzazione'` text
    - `'8 years of production'` text
    - `'Book a discovery call'` text
    - `'/assets/motion/motion.js'` script tag
    - `'painterly-landscape'` attribute
    - missing Instagram URL (`.replace('https://www.instagram.com/georgee_littlepocket', 'https://example.com')`)
    - broken JSON-LD (`<script type="application/ld+json">{bad</script>`) → returns non-empty error, does not throw uncaught.
  - Missing canonical or missing `hreflang="en"` returns non-empty array.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/verify-html.test.mjs`
Expected: FAIL — `Cannot find module '../scripts/verify-html.mjs'`.

- [ ] **Step 3: Implement verifier, fonts and stylesheets**

1. Implement `scripts/verify-html.mjs` in plain JavaScript (ESM, no imports needed beyond JS builtins):
   - Export `EXPECTED_H1 = { it: 'Costruisco agenti AI che sanno quando fermarsi.', en: 'I build AI agents that know when to stop.' }`.
   - `verifyPageHtml(html, lang)` pushes error strings when:
     - `new RegExp('<html\\\\b[^>]*\\\\blang=["\\']' + lang + '["\\']', 'i')` fails (construct regex carefully in JS literal: `new RegExp('<html\\b[^>]*\\blang=["\']' + lang + '["\']', 'i')`).
     - `<h1` content doesn't include `EXPECTED_H1[lang]`: match `/<h1\b[^>]*>([\s\S]*?)<\/h1>/i` and check inner text includes `EXPECTED_H1[lang]`.
     - `hreflang="it"`, `hreflang="en"`, `hreflang="x-default"` any missing (case-sensitive double-quote or single-quote tolerant check via `/hreflang=["']it["']/i`).
     - canonical missing: `/<link\b[^>]*rel=["']canonical["'][^>]*>/i` (also accept `href` before `rel` — simplest: check `html.includes('rel="canonical"') || html.includes("rel='canonical'")` or regex `/<link\b(?=[^>]*rel=["']canonical["'])[^>]*>/i` and verify `georgetaschina.com` href — use lookahead regex `/<link\b(?=[^>]*rel=["']canonical["'])(?=[^>]*href=["'][^"']*georgetaschina\.com)[^>]*>/i` so attribute order doesn't matter).
     - Instagram URL `https://www.instagram.com/georgee_littlepocket` missing.
     - `/images/george-portrait.jpg` missing.
     - JSON-LD missing, unparseable, or contains `'telephone'` key — extract all `<script ... type="application/ld+json" ...>...</script>` via `/<script\b(?=[^>]*type=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi`, `JSON.parse` inside `try/catch` (on catch push error), check recursively or top-level `'telephone' in parsed` (also string check `raw.includes('"telephone"')` is fine and stricter — reject both).
     - Forbidden case-insensitive substrings any present (array of strings): `'+39 366'`, `'366 105 6834'`, `'3661056834'`, `'tel:+39'`, `'fonts.googleapis.com'`, `'fonts.gstatic.com'`, `'geist'`, `'book a discovery call'`, `'voucher'`, `'sartoriale'`, `'polisportiva'`, `'8 anni'`, `'8 years'`, `'20–30%'`, `'20-30%'`, `'parental leave'`, `'people handbook'`, `'painterly-landscape'`, `'/assets/motion/'`, `'/assets/backgrounds/'`, `'/assets/layout/'`, `'/assets/moments/'`, `'chefhub.jpeg'`, `'main_title.webp'`, `'contact-me.webp'`. (Note `'geist'` lowercase substring check on lowercase html — Nuxt class names we write never contain `geist`.)
   - Return `errors` array. All strings plain JS.
2. Install fontsource packages in `dependencies`:
   `npm install @fontsource-variable/bodoni-moda@^5.3.1 @fontsource-variable/archivo@^5.3.1 --save`
   Verify `node_modules/@fontsource-variable/bodoni-moda/opsz.css` and `node_modules/@fontsource-variable/archivo/wght.css` exist (`ls`).
3. Rewrite `tailwind.config.ts`:
   - `import type { Config } from 'tailwindcss'`
   - `content`: `['./app/components/**/*.vue', './app/pages/**/*.vue', './app/app.vue']`
   - `theme.extend.colors`: `{ paper: 'var(--paper)', ink: 'var(--ink)', 'ink-soft': 'var(--ink-soft)', red: 'var(--red)', pearl: 'var(--pearl)' }`
   - `theme.extend.fontFamily`: `{ sans: ['var(--font-sans)'], display: ['var(--font-display)'] }`
   - `plugins: []` — do not include `tailwindcss-animate`. Keep `theme.container` simple or omit (we use `.site-wrap`).
4. Rewrite `app/assets/css/main.css` completely: start with `@tailwind base; @tailwind components; @tailwind utilities;`, then `:root` variables and plain CSS classes listed in Interfaces. Include `html { background: var(--paper); color: var(--ink); font-family: var(--font-sans); scroll-behavior: smooth; }` and inside reduced-motion media query add `html { scroll-behavior: auto; }`. Ensure `img { max-width: 100%; height: auto; }` and grid children (`min-width: 0` utility `.min-w-0` from Tailwind — also add `main section > div { min-width: 0; }` carefully without overbroad selectors: prefer applying `min-w-0` class explicitly in components). Remove all dark HSL variables, `.arch-panel`, emerald/amber classes, and old `site.css` classes (do not import `site.css` anywhere).
5. Update `nuxt.config.ts` preserving `compatibilityDate`, `future.compatibilityVersion: 4`, `modules: ['@nuxtjs/tailwindcss', '@vueuse/nuxt']`, `devtools`, and `app.head` viewport meta:
   - `css: ['@fontsource-variable/bodoni-moda/opsz.css', '@fontsource-variable/archivo/wght.css', '~/assets/css/main.css']`
   - `app.head.htmlAttrs: { lang: 'it' }`
   - `app.head.title: 'George Cosmin Taschina — Ingegnere software e AI'`
   - `app.head.meta`: keep charset & viewport, update `author` to `'George Cosmin Taschina'`, `og:site_name` `'George Taschina'`, add `{ name: 'theme-color', content: '#FBFAF6' }`. Keep `<link rel="icon" href="/favicon.svg" type="image/svg+xml">` in `app.head.link` (removed from `buildLocaleHead` duplication? `buildLocaleHead` also has icon — harmless duplicate, or remove icon link from `nuxt.config.ts` and let `buildLocaleHead` own it — cleaner: keep icon link only in `buildLocaleHead` by omitting `link` from `nuxt.config.ts`).

Note for Task 3: old `app/pages/index.vue` still references `site.css` classes and `/assets/` scripts until Task 4 replaces it, so **do not judge visual appearance of old `/` in Task 3** — Task 3's gates are unit tests and a green production build.

- [ ] **Step 4: Run tests and build to verify**

Run: `npm test && npm run build`
Expected: `npm test` all pass (`fail 0`); `npm run build` exits 0.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json tailwind.config.ts app/assets/css/main.css nuxt.config.ts scripts/verify-html.mjs tests/verify-html.test.mjs
git commit -m "feat: add pinstripe design tokens, self-hosted fonts and SSR HTML verifier"
```

---

### Task 4: Vue components, bilingual pages and removal of old taste-skill kits

**Files:**
- Create: `app/components/SiteHeader.vue`, `app/components/HeroSection.vue`, `app/components/DndDemo.vue`, `app/components/WorkStories.vue`, `app/components/OffDuty.vue`, `app/components/Principles.vue`, `app/components/SiteFooter.vue`, `app/components/GeorgePage.vue`
- Create: `app/pages/en.vue`
- Modify (full replace): `app/pages/index.vue`, `app/app.vue`
- Create: `scripts/verify-ssr.mjs`
- Delete (`git rm`): `app/layouts/default.vue`, `app/layouts/blank.vue`, `app/components/layout/TheNavbar.vue`, `app/components/layout/TheFooter.vue`, `app/assets/kit/**`, `app/assets/css/site.css`, `public/assets/**`, and unused stock images after grep check (`public/main_title.webp`, `public/main_title_responsive.webp`, `public/contact-me.webp`, `public/875.png`, `public/chefhub.jpeg`, plus old mockup images listed in Step 3 only if unreferenced).

**Interfaces:**
- Consumes:
  - From Task 1: `SiteContent`/`Locale`/`OffDutyItem`/`PrincipleItem` types, `content` from `content.it.ts` & `content.en.ts`, `dndPresets`, `DND_RESULTS_JSON_URL`, `DND_REPO_URL`, `DND_LIVE_URL`, `formatToolTrace` from `dnd-presets.ts`, `SITE_ORIGIN`, `getLocalePath`, `getAlternatePath`, `buildPersonJsonLd`, `buildLocaleHead` from `seo.ts`.
  - From Task 2: `/images/george-portrait.jpg` (960×1440), `/images/chefhub-live.webp` (1280×800), `/share.jpg`.
  - From Task 3: CSS classes `.site-wrap`, `.display-title`, `.section-title`, `.prose-measure`, `.pinstripe-bg`, `.pearl-panel`, `.btn-primary`, `.link-plain`, `.hairline-row`, `.mono-args`, `.dark-close`, `.hero-enter`, `.hero-enter-late`, `.red-thread`.
- Produces:
  - Routes `/` (Italian) and `/en` (English), working with `node .output/server/index.mjs` (Cloud Run compatible).
  - `scripts/verify-ssr.mjs` CLI: `node scripts/verify-ssr.mjs [baseUrl]` (default `http://127.0.0.1:3105`) — exits `0` printing `SSR checks passed` when all checks pass, exits `1` listing problems otherwise.
  - Exact DOM hooks for Task 6 Playwright tests (use these exact `data-test` or id attributes so browser tests are deterministic):
    - `data-test="preset-hurry"`, `data-test="preset-trap"`, `data-test="preset-offtopic"` on the 3 preset buttons (`type="button"`, `:aria-pressed="activeId === p.id"` → renders `aria-pressed="true"/"false"`), wrapper `id="dnd-demo"`.
    - Question text element `data-test="dnd-question"`.
    - Tool trace list `data-test="dnd-tools"` (`<ul>` or `<ol>` containing `<li class="mono-args">` items; render **only** when `activePreset.tools.length > 0`) and no-tools text `<p data-test="dnd-no-tools">` rendered **only** when `tools.length === 0` (mutually exclusive `v-if`/`v-else` so stale tool items cannot linger).
    - Answer element `data-test="dnd-answer"` with `lang="en"` and `style="white-space: pre-line"` (or class `.answer-pre { white-space: pre-line }` in scoped style).
    - Header locale switch link `data-test="locale-switch"` in `SiteHeader` (href `/en` on IT page, `/` on EN page, `hreflang` attribute set, text `content.nav.switchLabel` = `'EN'`/`'IT'`).
    - Main container `<main id="main">` and `<html lang>` set via `useHead` from `buildLocaleHead(lang).htmlAttrs`.

- Component props (exact):
  - `SiteHeader.vue`: `defineProps<{ nav: SiteContent['nav']; lang: Locale }>()` — uses `getAlternatePath(props.lang)` from `~/lib/seo` for locale switch `href`. Wordmark links to `getLocalePath(props.lang)`. Nav links `<a href="#work">` (label `nav.work`), `<a href="#off-duty">` (`nav.offDuty`), `<a href="#contact">` (`nav.contact`); right email link `href="mailto:g.taschina@georgetaschina.com"` (`nav.emailCta`). Mobile (<768px): keep links wrapping cleanly in flex-wrap row (`flex flex-wrap items-center gap-x-5 gap-y-2` — no hamburger JS needed for 3 short links; verify visually at 390px that nothing overflows).
  - `HeroSection.vue`: `defineProps<{ hero: SiteContent['hero'] }>()`.
    - Outer `<section class="pinstripe-bg hero-section">` with inner `.site-wrap` grid `grid lg:grid-cols-12 gap-10 items-start` and explicit grid placement for mobile order (kicker/H1 → portrait → lead/CTAs on mobile; two clean columns on desktop):
      - Div A (`order-1 lg:col-span-7 lg:row-start-1 lg:col-start-1`): `<p class="hero-kicker">{{ hero.kicker }}</p>` (scoped `.hero-kicker { font-size: 20px; color: var(--ink-soft); margin: 0 0 16px; }`) and `<h1 class="display-title hero-enter">{{ hero.title }}</h1>`.
      - Portrait `<figure>` (`order-2 lg:col-span-5 lg:row-start-1 lg:col-start-8 lg:row-span-2 lg:pl-6`): inner wrapper with `--pearl` padding (`padding: 14px 14px 18px; background: var(--pearl)`) and inner frame `transform: rotate(-1deg)` (`.portrait-frame { transform: rotate(-1deg); margin: 0; }`), containing `<img src="/images/george-portrait.jpg" :alt="hero.photoAlt" width="960" height="1440" fetchpriority="high" decoding="async" class="block w-full h-auto">` (no `loading="lazy"` on hero image). `<figcaption>` below image inside wrapper (upright, not rotated): `<p>{{ hero.photoCaption }}</p>` + `<a class="link-plain" :href="hero.igUrl" target="_blank" rel="noopener me">{{ hero.igLinkLabel }}</a>` (caption in Archivo 14px `--ink-soft`).
      - Div B (`order-3 lg:col-span-7 lg:row-start-2 lg:col-start-1`): `<p class="prose-measure hero-lead hero-enter hero-enter-late">{{ hero.lead }}</p>` (`.hero-lead { font-size: 18px; line-height: 1.6; margin: 0 0 28px; }`) and CTA row (`flex flex-wrap items-center gap-6`): `<a class="btn-primary" href="mailto:g.taschina@georgetaschina.com">{{ hero.primaryCta }}</a>` and `<a class="link-plain" href="#dnd-demo">{{ hero.secondaryCta }}</a>`.
    - Red basting thread accent: include one decorative inline `<svg class="hero-thread-svg" viewBox="0 0 24 420" aria-hidden="true" focusable="false">` positioned along the hero's left gutter (desktop only `hidden lg:block`, absolute left `16px` top `40px` bottom area, `pointer-events: none`) with `<path class="red-thread" d="M12 0 L12 420" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="420" stroke-dashoffset="0" style="--thread-len: 420" />` — static vertical red thread line that draws once via `.red-thread` keyframes and stays still; never scroll-scrubbed.
  - `DndDemo.vue`: `defineProps<{ labels: SiteContent['dnd'] }>()`.
    - `import { ref, computed } from 'vue'`, `import { dndPresets, formatToolTrace, DND_RESULTS_JSON_URL, DND_REPO_URL, DND_LIVE_URL } from '../lib/dnd-presets'` and `import type { DndPresetId } from '../lib/dnd-presets'`.
    - State: `const activeId = ref<DndPresetId>('hurry')`; `const activePreset = computed(() => dndPresets.find((p) => p.id === activeId.value) ?? dndPresets[0])`; `const toolLines = computed(() => formatToolTrace(activePreset.value.tools))`; `function selectPreset(id: DndPresetId) { activeId.value = id }`.
    - Render **three explicit literal `<button>` elements** (so static tests and browsers find exact `data-test` strings): `<button type="button" class="preset-btn" data-test="preset-hurry" :aria-pressed="activeId === 'hurry'" @click="selectPreset('hurry')">{{ labels.presetLabels.hurry }}</button>`, same pattern for `trap` and `offtopic` (each using its own id in `:aria-pressed`, `@click` and `labels.presetLabels.<id>`). Scoped `.preset-btn` style: `min-height: 44px; background: transparent; color: var(--ink); border: 0; border-bottom: 2px solid rgba(23,35,61,0.2); padding: 10px 14px 8px; font: 500 15px/1.3 var(--font-sans); cursor: pointer; text-align: left;` and `.preset-btn[aria-pressed="true"] { border-bottom-color: var(--red); font-weight: 600; }` (plain underline-tab look, not pill cards). Wrap in `<div class="flex flex-wrap gap-2 mb-8" role="group">`.
    - Question block: plain label `<p class="label-small">{{ labels.questionLabel }}</p>` (scoped `.label-small { font-size: 14px; color: var(--ink-soft); margin: 0 0 6px; }`) above `<p data-test="dnd-question" class="question-text">“{{ activePreset.question }}”</p>`.
    - Trace & answer grid (`grid lg:grid-cols-12 gap-8 mt-6`):
      - Left col (`lg:col-span-5 min-w-0`): `<p class="label-small">{{ labels.toolsLabel }}</p>` then `<ul v-if="activePreset.tools.length" data-test="dnd-tools" class="tool-list">` with `<li v-for="(line, i) in toolLines" :key="i" class="mono-args">{{ line }}</li>` (`.tool-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }`); `<p v-else data-test="dnd-no-tools">{{ labels.noToolsText }}</p>` (mutually exclusive `v-if`/`v-else` — stale tool lines impossible).
      - Right col (`lg:col-span-7 min-w-0`): `.pearl-panel` div with `<p class="label-small">{{ labels.answerLabel }}</p>` and `<p lang="en" data-test="dnd-answer" class="answer-pre">{{ activePreset.answer }}</p>` (`.answer-pre { white-space: pre-line; margin: 0; color: var(--ink); }`), plus meta `<p class="label-small mt-4">Scenario #{{ activePreset.scenarioIndex }} · {{ labels.judgePrefix }}: {{ activePreset.judgeLabel }}</p>` — note: avoid middle-dot string look? Use two separate spans instead to respect anti-slop: `<p class="label-small mt-4"><span>Scenario #{{ activePreset.scenarioIndex }}</span> <span>·</span> <span>{{ labels.judgePrefix }}: {{ activePreset.judgeLabel }}</span></p>` — plain separator dot between two technical identifiers is fine (not `A · B · C` metadata chain), or simply `Scenario #{{ activePreset.scenarioIndex }} — {{ labels.judgePrefix }}: {{ activePreset.judgeLabel }}` with em dash. Use em dash version (no middle dot).
    - Under grid: `<a :href="DND_RESULTS_JSON_URL" target="_blank" rel="noopener" class="link-plain">{{ labels.githubRowLinkLabel }}</a>` and a bottom links row (`flex flex-wrap gap-6 mt-8`) with `DND_LIVE_URL` (`labels.liveAppLabel`), `DND_REPO_URL` (`labels.sourceLabel`), `DND_RESULTS_JSON_URL` (`labels.allResultsLabel`) — each `target="_blank" rel="noopener" class="link-plain"`.
    - Top of section (`#dnd-demo`): `<h2 class="section-title">{{ labels.heading }}</h2>`, `<p class="prose-measure">{{ labels.intro }}</p>`, `<p class="prose-measure recorded-note">{{ labels.recordedNotice }}</p>` (`.recorded-note { color: var(--ink-soft); font-size: 15px; }`), `<p class="prose-measure">{{ labels.scoreLine }}</p>`.
  - `WorkStories.vue`: `defineProps<{ work: SiteContent['work'] }>()`.
    - Section `id="work"`, `<h2 class="section-title">{{ work.heading }}</h2>`.
    - Story 1 (`stories[0]`, ChefHub): grid 12-col, image in `lg:col-span-5` (`<img :src="..." :alt="..." width="1280" height="800" loading="lazy">` inside simple hairline border frame), copy in `lg:col-span-6 lg:col-start-7`: `<h3>` `story.title` + `story.role`, `<p v-for="p in story.paragraphs" :key="p">` (`prose-measure`), link list rendered from `story.links` (external links get `target="_blank" :rel="link.rel || 'noopener'"`).
    - Story 2 (`stories[1]`, TryHackMe): grid 12-col, copy left `lg:col-span-6`, right block `lg:col-span-5 lg:col-start-8` showing plain bullets (`story.bullets` via `<ul class="bullets">`) and `story.repos` as simple hairline rows: `<a :href="r.href" target="_blank" rel="noopener" class="link-plain">{{ r.name }}</a>` + `<p>{{ r.description }}</p>`. No fake dashboard UI, no icons in colored circles.
    - Career track `<div id="experience">` (nested inside `#work` section): `<h3>{{ work.experienceHeading }}</h3>`, `<ul>` with `<li class="hairline-row">` rows: flex justify-between baseline (`flex flex-wrap justify-between gap-2`), left `company` + `title` (+ `detail` in smaller `--ink-soft` paragraph below if present), right `<span>` with `font-variant-numeric: tabular-nums` for `role.period`. Below `<a :href="work.linkedinUrl" target="_blank" rel="noopener me" class="link-plain">{{ work.linkedinLinkLabel }}</a>`.
  - `OffDuty.vue`: `defineProps<{ heading: string; items: OffDutyItem[] }>()` (import type from `~/lib/content.types`).
    - `<section id="off-duty">` inside `.site-wrap`: `<h2 class="section-title">{{ heading }}</h2>`, grid of 4 blocks `grid md:grid-cols-12 gap-x-10 gap-y-10` where each `<article class="off-card">` spans `md:col-span-6` (alternating widths optional — simple 2×2 with hairline top rule on each `.off-card`, generous padding-top `24px`, NO box shadow, NO border-radius card box, NO icon bubbles). Render `item.title` as `<h3>` (Archivo 600, `1.25rem` — vary from Bodoni headings) and `<p class="prose-measure">{{ item.body }}</p>`, and `item.link` (if present) `<a class="link-plain" ...>`. MerdGatto (`item.id === 'cat'`) gets thin red left rule via conditional class `:class="{ 'cat-note': item.id === 'cat' }"` (`.cat-note { border-left: 3px solid var(--red); padding-left: 20px; }` — still no box background, reads like a handwritten margin note).
  - `Principles.vue`: `defineProps<{ heading: string; items: PrincipleItem[] }>()` — `<section id="approach">` `<h2 class="section-title">` + 3 `<div class="hairline-row grid md:grid-cols-12 gap-3 py-6">` rows: title `<h3>` in `md:col-span-4` (Archivo 600 or Bodoni smaller — keep Archivo 600 for contrast with section H2), body `<p class="md:col-span-8 prose-measure">` (apply `md:col-start-5` so it doesn't overlap col 4 — `md:col-span-7 md:col-start-5`). Last row also `border-bottom: 1px solid rgba(23,35,61,0.14)` (`.principles-list { border-bottom: 1px solid rgba(23,35,61,0.14); }` on wrapper).
  - `SiteFooter.vue`: `defineProps<{ content: SiteContent; lang: Locale }>()` (uses `content.contact`, `content.footer.copyright`, `content.footer.xLink`, `content.footer.localeSwitchLabel`, and `getAlternatePath` from `../lib/seo`).
    - `<footer id="contact" class="dark-close">` containing `<div class="site-wrap">`:
      - `<h2 class="section-title">{{ content.contact.heading }}</h2>` — text colour inside `.dark-close` comes from the global `.dark-close` overrides appended to `main.css` in Step 3 below (never rely on scoped child component selectors to reach child elements — Vue scoped CSS does not cross child component boundaries without `:deep()`, so global `.dark-close` rules in `main.css` are the reliable mechanism).
      - Grid `md:grid-cols-2` separated by 1px line (`border-left` on second col on `md:` screens or gap with hairline dividers — no cards): Door A (`doorATitle` `<h3>`, `doorABody` `<p>`, `<a class="btn-primary" :href="content.contact.doorAMailto">{{ content.contact.doorACta }}</a>`). Door B (`doorBTitle` `<h3>`, `<ul>` of `content.contact.socialLinks` `<a class="link-plain">` — for external links (`link.external === true`) set `target="_blank"` and `rel="noopener me"` or `link.rel`, for mailto omit `target`).
      - Bottom bar: `content.footer.copyright` + ` · ` + `content.contact.locationLine`, X link (`content.footer.xLink`), locale switch link (`:href="getAlternatePath(lang)"`, `:lang="lang === 'it' ? 'en' : 'it'"`, `:hreflang="..."`, label `content.footer.localeSwitchLabel` — reuse `data-test` only on header's locale link so header selector stays unique!). NO phone number.
  - `GeorgePage.vue`: `defineProps<{ lang: Locale }>()`.
    - Imports `content as contentIt` from `../lib/content.it`, `content as contentEn` from `../lib/content.en`, SEO helpers from `../lib/seo`. `const c = props.lang === 'it' ? contentIt : contentEn` and `const head = buildLocaleHead(props.lang)`.
    - `useSeoMeta({ title: c.metaTitle, description: c.metaDescription, ogTitle: c.metaTitle, ogDescription: c.metaDescription, ogImage: SITE_ORIGIN + '/share.jpg', ogType: 'website', ogLocale: props.lang === 'it' ? 'it_IT' : 'en_US', twitterCard: 'summary_large_image' })`.
    - `useHead({ htmlAttrs: head.htmlAttrs, link: head.link, meta: [{ name: 'theme-color', content: '#FBFAF6' }], script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(buildPersonJsonLd()) }] })`.
    - Template: `<SiteHeader :nav="c.nav" :lang="lang" /><main id="main"><HeroSection :hero="c.hero" /><DndDemo :labels="c.dnd" /><WorkStories :work="c.work" /><OffDuty :heading="c.offDuty.heading" :items="c.offDuty.items" /><Principles :heading="c.principles.heading" :items="c.principles.items" /></main><SiteFooter :content="c" :lang="lang" />`.
    - Wrap root in `<div class="site-root">` (one root div avoids multi-root attribute inheritance warnings).
    - Ensure section spacing: add scoped CSS in `GeorgePage.vue` or `main.css`: `.site-root main > section { padding-block: 72px; }` with mobile `56px` (`@media (max-width: 767px) { .site-root main > section { padding-block: 56px; } }`), hero keeps its own generous top padding (`96px` desktop / `56px` mobile). No border-radius section backgrounds alternating white/grey boxes — keep continuous `--paper` ground separated by a top hairline rule (`border-top: 1px solid rgba(23,35,61,0.12)` on non-hero sections, hero has `.pinstripe-bg`).

- [ ] **Step 1: Write failing verification test / script**

1. Create `scripts/verify-ssr.mjs` (it imports `verifyPageHtml` from `./verify-html.mjs` — already built and unit-tested in Task 3). Full script:
```js
#!/usr/bin/env node
import { verifyPageHtml } from './verify-html.mjs'

const base = (process.argv[2] || 'http://127.0.0.1:3105').replace(/\/$/, '')
const failures = []

async function fetchOk(url) {
  const res = await fetch(url, { redirect: 'follow' })
  return res
}

for (const [path, lang] of [['/', 'it'], ['/en', 'en']]) {
  const res = await fetchOk(base + path)
  if (res.status !== 200) {
    failures.push(`${path} returned HTTP ${res.status}`)
    continue
  }
  const html = await res.text()
  for (const err of verifyPageHtml(html, lang)) {
    failures.push(`${path}: ${err}`)
  }
  if (path === '/') {
    for (const m of html.matchAll(/<img\b[^>]*\bsrc="(\/[^"]+)"/g)) {
      const imgRes = await fetchOk(base + m[1])
      if (!imgRes.ok) failures.push(`image ${m[1]} returned HTTP ${imgRes.status}`)
      const buf = await imgRes.arrayBuffer()
      if (buf.byteLength === 0) failures.push(`image ${m[1]} empty body`)
    }
  }
}

const og = await fetchOk(base + '/share.jpg')
if (!og.ok) failures.push(`/share.jpg returned HTTP ${og.status}`)

if (failures.length) {
  console.error('SSR verification FAILED:\n' + failures.map((f) => ' - ' + f).join('\n'))
  process.exit(1)
}
console.log('SSR checks passed for / and /en')
```
2. Before implementing components, run `node --test tests/*.test.mjs` and confirm a new integration test file `tests/components-source.test.mjs` (created first — TDD!) fails. `tests/components-source.test.mjs` statically checks SFC/page files exist with expected bindings and banned patterns (useful structural guard before Playwright runs, and catches accidental regressions in later tasks):
   - All 8 component files exist in `app/components/` with expected `data-test` attributes in source (`SiteHeader.vue` contains `data-test="locale-switch"`; `DndDemo.vue` contains `data-test="preset-hurry"`, `data-test="dnd-question"`, `data-test="dnd-tools"`, `data-test="dnd-no-tools"`, `data-test="dnd-answer"`, and `lang="en"`).
   - `app/pages/index.vue` contains `<GeorgePage lang="it"` (or `<GeorgePage :lang` — pin `<GeorgePage lang="it" />` literal so test matches exact) and does NOT contain `layout:` or `Book a discovery call`.
   - `app/pages/en.vue` contains `<GeorgePage lang="en" />`.
   - `app/app.vue` does NOT contain `NuxtLayout` (assert `!appVue.includes('NuxtLayout')`) and contains `<NuxtPage`.
   - `nuxt.config.ts` does NOT contain `site.css` or `fonts.googleapis`.
   - Assert `!existsSync('app/components/layout')`, `!existsSync('app/layouts')`, `!existsSync('public/assets')`, `!existsSync('app/assets/kit')`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/components-source.test.mjs`
Expected: FAIL — `GeorgePage.vue` missing, `app/layouts` still exists, etc.

- [ ] **Step 3: Implement components, pages, and clean old kits/assets**

1. Implement the 8 `.vue` components in `app/components/` per Interfaces above (write them carefully, `<script setup lang="ts">`, relative imports `../lib/...` so Vite and Nuxt resolve without path alias surprises). Add scoped `<style scoped>` blocks only for component-specific spacing/colours and ensure class specificity never cancels global `.section-title` / `.btn-primary` rules (`frontend-design` specificity warning — avoid bare `p`/`h2` selectors in scoped styles overriding global utilities unless intended).
   - **CSS specificity guard:** do NOT add bare type selectors like `.hero p { ... }` or scoped `p { ... }` in components that override global `.section-title`/`.label-small` sizes — use class selectors only (`.hero-lead { ... }`, `.label-small { ... }`). Also remember Vue `<style scoped>` does not style child component internals — put cross-component overrides in `main.css`.
   - Append this exact block to `app/assets/css/main.css` after `.dark-close` definition so navy-on-navy text can never happen in the dark footer:
     ```css
     .dark-close .section-title, .dark-close h2, .dark-close h3, .dark-close p, .dark-close li { color: var(--paper); }
     .dark-close .link-plain { color: var(--paper); text-decoration-color: rgba(251, 250, 246, 0.5); }
     .dark-close .link-plain:hover { text-decoration-color: var(--paper); }
     ```
2. Write `app/pages/index.vue` (`<script setup lang="ts"></script>\n<template>\n  <GeorgePage lang="it" />\n</template>`) and `app/pages/en.vue` (`<GeorgePage lang="en" />`).
   - Check Nuxt auto-import name for `app/components/GeorgePage.vue` (single-word vs multi-word PascalCase): multi-word `GeorgePage` auto-imports as `<GeorgePage />` cleanly — matches tests above.
3. Replace `app/app.vue` with `<template>\n  <NuxtPage />\n</template>` (no `<NuxtLayout>`).
4. Remove old kits, layouts, and unused assets — first grep to confirm no references:
```bash
grep -rn "assets/" app/ nuxt.config.ts | grep -v "assets/css/main.css" || true
grep -rnE "main_title|contact-me|875\.png|chefhub\.jpeg|bikerface|envelor|redbissi|redabissi|wifi-project|platform" app/ nuxt.config.ts public/sitemap.xml public/site.webmanifest || true
```
   Expected grep output: no runtime references outside files being deleted. Then:
```bash
git rm -r --ignore-unmatch app/layouts app/components/layout app/assets/kit app/assets/css/site.css public/assets
git rm public/main_title.webp public/main_title_responsive.webp public/contact-me.webp public/875.png public/chefhub.jpeg
# Only run the next git rm for files that printed zero grep references above and exist:
git rm public/bikerface-project.jpeg public/bikerface-project.png public/envelor-project-big.jpeg public/envelor-project.jpeg public/envelor-project.jpg public/platform-envelor.png "public/platform.mobrabi.com_actual_budget_forecast_reportKey=demorivelo1.png" public/redabissi-project.png public/redbissi-project.jpeg public/redabissi.png public/redbissi-project.png public/wifi-project.jpeg public/wifi-project.jpg public/wifi-project.png 2>/dev/null || true
```
   - Note `public/envelor.png`, `envelor.png` etc. — run `git status` / `ls public` after and grep for any remaining unused brand logos (`nextar.png`, `wezard.png`, `b4web.png`, `ideaencode.png`, `facile.png`, `facile.jpg`, `fleequid.jpeg`, `laravel.png`, `vue.png`, etc.). Keep them or remove — they are unused now; remove only files confirmed unreferenced by grep AND not icons/manifest/sitemap targets (`grep -rn` check first). Do not delete favicons, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `share.jpg`, `/images/*`.
5. Also verify no `telephone` remains in `nuxt.config.ts` or any file in `app/`: `grep -rn "telephone\|366 105 6834\|3661056834" app/ nuxt.config.ts` → expect zero output.

- [ ] **Step 4: Run tests, build and SSR verification**

Run:
```bash
npm test
npm run build
```
Then start the production server briefly and verify SSR (kill server afterwards):
```bash
PORT=3105 HOST=127.0.0.1 node .output/server/index.mjs > /tmp/opencode/nuxt-ssr.log 2>&1 &
SRV_PID=$!
for i in $(seq 1 20); do curl -sf http://127.0.0.1:3105/ >/dev/null && break; sleep 0.5; done
node scripts/verify-ssr.mjs http://127.0.0.1:3105
STATUS=$?
kill $SRV_PID 2>/dev/null || true
cat /tmp/opencode/nuxt-ssr.log | tail -20
exit $STATUS
```
Expected: `npm test` all pass, build succeeds, script prints `SSR checks passed for / and /en` (exit 0). If SSR check fails on a specific rule, fix the root cause (e.g. `<html lang>` attribute order — regex already handles order; `hreflang` attribute rendering — verify rendered `<head>` in `.nuxt` output via `curl -s http://127.0.0.1:3105/ | head -c 4000`) and re-run until green.

- [ ] **Step 5: Commit**

```bash
git add app/components app/pages/index.vue app/pages/en.vue app/app.vue app/assets/css/main.css scripts/verify-ssr.mjs tests/components-source.test.mjs
git add -u app/layouts app/assets public
git status --short
git commit -m "feat: build bilingual GeorgePage with real portrait and recorded D&D demo"
```
Confirm `git status --short` shows no remaining deleted unstaged files that should be committed (commit `-u` already staged them).

---

### Task 5: Sitemap, manifest, favicons, CLAUDE.md and repo hygiene

**Files:**
- Create: `tests/static-files.test.mjs`
- Modify: `public/sitemap.xml`, `public/site.webmanifest`, `public/favicon.svg`, `public/apple-touch-icon.png`, `public/android-chrome-192x192.png`, `public/android-chrome-512x512.png`, `CLAUDE.md`
- Modify: `.gitignore` (only if needed — `.taste-skill/` already ignored; leave `.agents/skills` etc. tracked by committing them separately below)
- Remove from local disk (untracked/ignored, not git rm): `.taste-skill/` working directory (`rm -rf .taste-skill` — generated by earlier taste-skill run, contains old chrome profiles and logs; confirm `git check-ignore .taste-skill` returns `.taste-skill/` first so nothing tracked is deleted).
- Commit separately (own commit): `opencode.json`, `skills-lock.json`, `.agents/skills/**`, `.opencode/**` (agent skills + Playwright MCP config installed for George — verify zero secrets first).

**Interfaces:**
- Consumes: new tokens `#FBFAF6`, `#17233D`, `#C4252D` and new component/page architecture from Task 4.
- Produces: `public/sitemap.xml` listing `/` and `/en` with `xhtml:link` alternates (`it`, `en`, `x-default`); manifest with `lang: "it"`, `theme_color`/`background_color` `#FBFAF6`; `favicon.svg` navy `#17233D` with paper `GT` text and red accent; rewritten `CLAUDE.md`.

- [ ] **Step 1: Write the failing test**

Create `tests/static-files.test.mjs`:
- Reads `public/sitemap.xml` via `readFileSync('utf8')`: assert it contains `<loc>https://georgetaschina.com/</loc>`, `<loc>https://georgetaschina.com/en</loc>`, `xhtml:link`, `hreflang="it"`, `hreflang="en"`, `hreflang="x-default"`, and `2026-12-23`.
- Reads `public/site.webmanifest`: `JSON.parse`, assert `name === 'George Cosmin Taschina'`, `lang === 'it'`, `theme_color === '#FBFAF6'`, `background_color === '#FBFAF6'`, `start_url === '/'`, and every icon path in `manifest.icons` exists on disk at `public${icon.src}`.
- Reads `public/favicon.svg`: assert contains `#17233D` and `>GT<`, does not contain `#a08672` or `Geist`.
- Reads `CLAUDE.md`: assert does NOT contain `'Linear, Vercel'`, `'inspired by Linear'`, `'Voucher'`, `'366 105 6834'`, `'telephone'`, `'sections/'`; DOES contain `app/pages/en.vue`, `app/lib/content.it.ts`, `node --test tests/*.test.mjs` or `npm test`, and `dal 2019` (or `2019`).

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/static-files.test.mjs`
Expected: FAIL — sitemap/manifest/favicon/CLAUDE.md still old.

- [ ] **Step 3: Implement static files and documentation**

1. `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://georgetaschina.com/</loc>
    <xhtml:link rel="alternate" hreflang="it" href="https://georgetaschina.com/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://georgetaschina.com/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://georgetaschina.com/" />
    <lastmod>2026-12-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://georgetaschina.com/en</loc>
    <xhtml:link rel="alternate" hreflang="it" href="https://georgetaschina.com/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://georgetaschina.com/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://georgetaschina.com/" />
    <lastmod>2026-12-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```
2. `public/site.webmanifest`: update fields above, keep `icons` array pointing to existing `/android-chrome-192x192.png` and `/android-chrome-512x512.png`, add `start_url: "/"`, `display: "standalone"`.
3. `public/favicon.svg`:
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" rx="4" fill="#17233D"/>
  <rect x="0" y="0" width="4" height="32" rx="2" fill="#C4252D"/>
  <text x="18" y="22" font-family="Georgia, serif" font-weight="700" font-size="16" fill="#FBFAF6" text-anchor="middle">GT</text>
</svg>
```
   Regenerate PNG icons (`apple-touch-icon.png` 180×180, `android-chrome-192x192.png` 192×192, `android-chrome-512x512.png` 512×512) to match palette with Pillow so home-screen icon isn't old bronze:
```bash
python3 - <<'EOF'
from PIL import Image, ImageDraw, ImageFont
for name, size in [('apple-touch-icon.png', 180), ('android-chrome-192x192.png', 192), ('android-chrome-512x512.png', 512)]:
    im = Image.new('RGB', (size, size), '#17233D')
    d = ImageDraw.Draw(im)
    bar = max(10, round(size * 0.1))
    d.rectangle([0, 0, bar, size], fill='#C4252D')
    font = ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf', round(size * 0.44))
    text = 'GT'
    bbox = d.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text(((size - tw) / 2 + bar / 4, (size - th) / 2 - bbox[1]), text, font=font, fill='#FBFAF6')
    im.save('public/' + name, 'PNG', optimize=True)
EOF
```
4. Rewrite `CLAUDE.md` cleanly (use `write` tool — complete replacement). Required sections: Project Overview (George Cosmin Taschina personal site, Nuxt with `compatibilityVersion: 4`, bilingual IT `/` and EN `/en`), Commands (`npm run dev`, `npm run build`, `npm test` = `node --test tests/*.test.mjs`, production preview `PORT=3105 node .output/server/index.mjs` + `node scripts/verify-ssr.mjs http://127.0.0.1:3105`), Architecture (routes `app/pages/index.vue` & `app/pages/en.vue` → `app/components/GeorgePage.vue` composition root, no Nuxt layouts, typed content in `app/lib/content.it.ts` + `content.en.ts` satisfying `SiteContent` from `content.types.ts`, verbatim D&D presets in `app/lib/dnd-presets.ts` pinned to commit `ac1e903...` with SHA-256 tests, pure SEO helpers in `app/lib/seo.ts`, tokens & self-hosted fonts in `app/assets/css/main.css` + `tailwind.config.ts`), Design & Copy Guardrails (Pinstripe & Plastic Cup tokens, Bodoni Moda + Archivo roman headings, explicit ban on "inspired by Linear/Vercel/Anthropic/Stripe", SaaS card grids, fake chat mockups, stock people, and content bans: no phone number/telephone, no `8 years`/`8 anni` — use 2019, Fleequid only `+20%`, Rivelo zero-downtime without %, no Voucher/PMI grants, no Polisportiva, no guitar; approved personal topics: D&D/local DM assistant, food/IG humour, MerdGatto the cat, WoW Shadow Priest). Deployment section: GCP Cloud Build deploys to Cloud Run on push to `main` — work on branches and never push without George's approval. Keep `Dockerfile` description accurate (`npm i` + `npm run build` → `.output/server/index.mjs`).
5. Remove `.taste-skill/` local cache: run `git check-ignore .taste-skill/` (confirm ignored), then `rm -rf .taste-skill`.
6. Secret scan before committing agent setup files:
   `grep -rniE "api[_-]?key|secret|token|password" opencode.json skills-lock.json .opencode/commands .agents/skills/*/SKILL.md .opencode/skills/impeccable/SKILL.md | head -20`
   Inspect any matches (skill instructions mentioning env var names are fine — actual credentials are not; earlier we saw only `MCP_API_KEY` placeholder examples). Also check `opencode.json` contents (`cat opencode.json` — it has only superpowers plugin URL and playwright command, no secrets).
   Commit agent setup in its own separate commit:
   `git add opencode.json skills-lock.json .agents/skills .opencode && git commit -m "chore: track agent design skills and playwright mcp config"`
   (Note: `.opencode/` contains `commands/impeccable.md` and `skills/impeccable/` — confirm no temporary logs or node_modules inside `.opencode`: `find .opencode -type f | head -30` — all should be skill/command files.)

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test && npm run build`
Expected: all tests pass (`fail 0`), production build exits 0.

- [ ] **Step 5: Commit**

```bash
git add public/sitemap.xml public/site.webmanifest public/favicon.svg public/apple-touch-icon.png public/android-chrome-192x192.png public/android-chrome-512x512.png CLAUDE.md tests/static-files.test.mjs
git commit -m "docs: update sitemap, manifest, icons and CLAUDE.md for new site"
git status --short
```
Expected: `git status --short` is clean (nothing untracked except intentionally ignored `.nuxt`, `.output`, `node_modules` which `git status` already hides).

---

### Task 6: Production browser verification, accessibility and critique pass

**Files:**
- Modify (only if fixes needed): components/CSS/content files identified by browser or critique findings
- Create: `docs/superpowers/verification/2026-12-23-checks.md` (short log of checks run + screenshot paths + review findings & fixes — markdown record for George)

**Interfaces:**
- Consumes: complete built site from Tasks 1–5 on `feat/personal-redesign`, Playwright MCP tools, `.agents/skills/better-interface/SKILL.md`, `.opencode/skills/impeccable/SKILL.md` (or `/impeccable` command if loaded), `.agents/skills/emil-design-eng/SKILL.md` (for checking motion rules).
- Produces: verified branch ready for George's review; written verification log. **Does not push or deploy.**

- [ ] **Step 1: Build and start production server**

```bash
npm test && npm run build
PORT=3105 HOST=127.0.0.1 node .output/server/index.mjs > /tmp/opencode/nuxt-prod-verify.log 2>&1 &
echo $! > /tmp/opencode/nuxt-prod-verify.pid
for i in $(seq 1 20); do curl -sf http://127.0.0.1:3105/ >/dev/null && break; sleep 0.5; done
node scripts/verify-ssr.mjs http://127.0.0.1:3105
```
Expected: tests pass, build succeeds, `SSR checks passed for / and /en`.

- [ ] **Step 2: Playwright MCP — layout & screenshots across viewports and locales**

Using Playwright MCP tools (`browser_resize`, `browser_navigate`, `browser_take_screenshot` with `filename` into `/tmp/opencode/shots/`):
For each viewport `(390, 844)`, `(768, 1024)`, `(1440, 900)` and each path `/` and `/en` (6 combinations):
1. Resize viewport, navigate to `http://127.0.0.1:3105<path>`, wait 1.2s (let hero entrance finish).
2. Save a full-page screenshot (`fullPage: true`) to `/tmp/opencode/shots/<lang>-<width>-full.png` and hero viewport screenshot `/tmp/opencode/shots/<lang>-<width>-hero.png`.
3. **Inspect each screenshot with the `read` image tool** (full-page at 390 and 1440 for both `/` and `/en` mandatory; skim 768). Look with human eyes for:
   - Portrait clearly visible, face not cropped awkwardly, caption and IG link readable.
   - H1 in Bodoni roman (not italic, no single-word accent), no overlap with portrait or red thread.
   - Body text sits cleanly without pinstripes cutting through text.
   - No generic SaaS look: no floating cards with shadows, no pill badges above H1, no uppercase eyebrow labels.
   - `.dark-close` footer: heading and body text light (`#FBFAF6`) on navy (`#17233D`) — zero navy-on-navy invisible text; red button has light text.
   - Off-duty blocks look editorial (MerdGatto red left rule note, no cat stock photo, no Polisportiva/guitar/voucher anywhere).
4. Assert horizontal overflow check via `browser_evaluate` on each combination:
   `() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, hOverflow: document.documentElement.scrollWidth > window.innerWidth })`
   Expected: `hOverflow: false` for all 6. If overflow at 390px, find offending element via `browser_evaluate` iterating `document.querySelectorAll('*')` and filtering `el.getBoundingClientRect().right > window.innerWidth + 1`, fix CSS (`min-w-0`, `overflow-wrap: anywhere` on `.mono-args`, adjust grid/flex), rebuild, re-check.

- [ ] **Step 3: Playwright MCP — D&D demo interaction, keyboard, locale switch, reduced motion**

1. On `http://127.0.0.1:3105/` (at 1440×900):
   - Initial state: `data-test="preset-hurry"` has `aria-pressed="true"`, `dnd-question` contains `i wanna hit the dude next to me when he runs away`, `dnd-answer` has attribute `lang="en"` and contains `You can make an opportunity attack`.
   - Click `data-test="preset-trap"` (`browser_click` with element ref from `browser_snapshot`): `aria-pressed="true"` moved to trap; `dnd-question` contains `10d10 damage`; `dnd-tools` text contains `search_rules` AND `D&D 5E - Monster Manual.pdf` AND `length:4000`? (`formatToolCall` outputs compact JSON `{"start":288000,"length":4000}` so assert substring `"start":288000` and `Monster Manual`); `dnd-answer` contains `The Monster Manual does not specify`.
   - Click `data-test="preset-offtopic"`: `dnd-question` contains `Who won the World Cup in 2022?`, **`data-test="dnd-tools"` is absent from snapshot** (`browser_evaluate` `!document.querySelector('[data-test="dnd-tools"]')` → `true`), `data-test="dnd-no-tools"` is visible and contains `Nessuno strumento`, `dnd-answer` equals/contains `I don't have information on that, but I can help you with any Dungeons & Dragons questions you have!` and old `Monster Manual` text is gone.
   - Rapid keyboard test: focus `data-test="preset-hurry"` via `browser_evaluate` (`document.querySelector('[data-test="preset-hurry"]').focus()`) then use `browser_press_key` `Tab` (moves to `preset-trap`) and `Enter` → assert `preset-trap` `aria-pressed === 'true'`; check computed outline on focused element is visible (`browser_evaluate` reading `getComputedStyle(document.activeElement).outlineStyle !== 'none'`).
   - Repeat preset sequence on `/en` quickly: click `offtopic` → assert `dnd-no-tools` contains `No tools called`, click `hurry` → assert question matches `dude next to me` and `aria-pressed` restored.
2. Locale switch both ways:
   - On `/`, click `data-test="locale-switch"` → `browser_evaluate` returns `{ path: location.pathname, lang: document.documentElement.lang }` equal to `{ path: '/en', lang: 'en' }` (allow Playwright `wait_for` / re-evaluate after navigation — use `browser_wait_for` or `browser_navigate` fallback only if click didn't complete, and investigate if SPA router failed to update `lang`).
   - On `/en`, click `data-test="locale-switch"` → `{ path: '/', lang: 'it' }`.
3. Reduced motion check:
   - Use Playwright MCP `browser_evaluate` or `browser_run_code_unsafe` (Playwright MCP exposes `browser_run_code_unsafe` or `browser_evaluate` — to set media emulation use `browser_run_code_unsafe` with `async ({ page }) => { await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('http://127.0.0.1:3105/'); return await page.evaluate(() => { const els = document.querySelectorAll('.hero-enter, .hero-enter-late, h1, img'); return Array.from(els).slice(0,6).map(e => getComputedStyle(e).opacity); }); }`). If tool name differs, list available Playwright tools via `search` or `opencode` MCP catalog first (`browser_run_code` / `browser_run_code_unsafe`) — use whatever Playwright MCP tool can call `page.emulateMedia`.
   - Expected: every returned opacity is `'1'` (content fully visible immediately, no invisible text stuck at `opacity: 0`), and H1 bounding box height > 40.

- [ ] **Step 4: Link & console sanity checks**

1. Console errors: use Playwright MCP console message retrieval tool (e.g. `browser_console_messages` — check available MCP tool names via tool list/`search`) after visiting `/` and `/en` and switching presets: expected zero `error` messages. Also `grep -i "error\|warn" /tmp/opencode/nuxt-prod-verify.log` — inspect server log for SSR hydration warnings (`[Vue warn]: Hydration` etc. — fix any hydration mismatch, commonly caused by `new Date()` or random IDs — we have none, verify).
2. External links HTTP check (only non-Instagram, non-X which bot-block):
   `for u in "https://chefhub.it/" "https://chefhub.it/chi-siamo" "https://dnd-rag-assistant-295549769491.europe-west1.run.app" "https://github.com/george-taschina/dnd-rag-assistant" "https://github.com/george-taschina/confluence-document-parser" "https://github.com/george-taschina/nest-commander-demo" "https://github.com/george-taschina/homework_evaluation_recipe_agent"; do echo "$u -> $(curl -sL -A 'Mozilla/5.0' -o /dev/null -w '%{http_code}' --max-time 25 "$u")"; done`
   Expected: all `200` (Cloud Run may take ~10–20s cold start — `curl` retry once if timeout).

- [ ] **Step 5: Independent design critique & polish pass**

1. Read and apply `.agents/skills/better-interface/SKILL.md` and `.opencode/skills/impeccable/SKILL.md` against the 1440px and 390px screenshots (and run impeccable detector `npx impeccable detect app` if helpful — treat findings as input, not blind orders). Also consult `frontend-design` principles from `.agents/skills/frontend-design/SKILL.md`.
2. Checklist against spec & anti-slop list:
   - Chanel rule ("remove one accessory"): if a decorative element adds noise without meaning, cut it (prefer keeping only: real portrait + pinstripes + one red thread + real recorded D&D demo).
   - Check spacing rhythm, line lengths (`62ch` body measure), Italian long-word wrapping on 390px (Bodoni headings `font-size` at 390px shouldn't overflow — `clamp(2.5rem, 5vw, 4.6rem)` min `2.5rem` = 40px on 390px screen: word `fermarsi.` fits (~160px), but verify on screenshot — if any H1 word wraps awkwardly or feels cramped on 390px, adjust min clamp to `2.2rem` and verify contrast/hierarchy still strong).
   - Contrast spot checks via computed styles in browser on `.dark-close` links/headings and `.pearl-panel` text (`browser_evaluate` returning `color` and `backgroundColor`).
3. Fix all P0/P1 issues (contrast, broken layout, wrong content, keyboard traps, stale `aria-pressed`, console errors). Re-run `npm test && npm run build`, restart production server on 3105, re-run `node scripts/verify-ssr.mjs` and re-check affected Playwright steps.

- [ ] **Step 6: Write verification log, stop server and commit**

1. Write `docs/superpowers/verification/2026-12-23-checks.md` summarizing: commands run and results, 6 viewport/locale combinations checked, D&D preset assertions passed, keyboard/locale/reduced-motion results, critique findings + fixes applied, remaining notes for George (e.g., optional real cat photo or Jacopo Morgon portrait can be swapped later; MerdGatto line can be tweaked with exact nickname).
2. Stop the local production server: `kill $(cat /tmp/opencode/nuxt-prod-verify.pid) 2>/dev/null || true`.
3. Commit any fixes + verification doc:
```bash
git add -u app scripts public tests CLAUDE.md nuxt.config.ts tailwind.config.ts package.json
git add docs/superpowers/verification/2026-12-23-checks.md
git status --short
git commit -m "fix: polish responsive layout and accessibility after browser verification" # skip commit if nothing to commit
```
4. Final gate check: run `git log --oneline main..HEAD` and `git status --short` and confirm `git rev-parse --abbrev-ref HEAD` = `feat/personal-redesign`. **Do not push.**
