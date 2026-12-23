# George Taschina — Personal Website Redesign (Design Spec)

**Date:** 2026-12-23
**Status:** APPROVED by George (direction, scope, language strategy, personal boundaries and factual numbers confirmed in conversation). Ready for implementation planning (`writing-plans`).

**Locked by George:**
- **Direction A — "Pinstripe & a Plastic Cup"**
- **Audience:** Both — personal story up front, two clear doors at the end (companies / humans)
- **Languages:** **Italian default (`/`) + English (`/en`)**, real translated copy (not literal), `hreflang`
- **Approved off-clock topics:** D&D table + local DM assistant, food/humour/Instagram, WoW (Shadow Priest), and **MerdGatto** (confirmed: George's cat)
- **Explicitly NOT on the site (George opted out):** Polisportiva Fresonara, guitar/music, Voucher Digitalizzazione PMI / "AI Sartoriale" grant wording, phone number on the page.

---

## 1. Intent and why

George's site (`georgetaschina.com`) must feel like **George Cosmin Taschina** — face, clothes, humour, table, Piedmont, and projects — while still credibly converting CTOs/founders/Italian SMEs who need AI systems built properly.

Current site failure: redesigned with `taste-skill 2.5.1` under a `CLAUDE.md` brief saying *"inspired by Linear, Vercel, Anthropic, and Stripe"*. Result: dark grey `#111` + bronze `#a08672`, Geist, centred SaaS pill hero, a fake "People handbook §4.2 parental leave in Turin" chat, four card mockups, repeated "Book a discovery call", and stock illustrations of people who aren't George (including `public/chefhub.jpeg`, a bearded chef in a red apron who is **not** his co-founder Alberto — verified against Alberto's actual team photo on chefhub.it).

## 2. Verified source material (cite sources in code comments; nothing invented)

### Confirmed facts for copy
- **Career start:** **2019** — write *"dal 2019"* / *"since 2019"*. **Never write "8 years"** (2019→2026 is 7 years).
- **TryHackMe** (2026 – oggi / present): Software Engineer — AI Enablement (title on site: *Senior Software Engineer — AI Enablement*; LinkedIn lists Software Engineer at TryHackMe since Mar 2026; George's own `CLAUDE.md` and site use *Senior Software Engineer, AI Enablement & Growth* — use **Senior Software Engineer — AI Enablement** as on his site/GitHub headline). Scope per his GitHub README: internal software factories, MCP integrations, LLM engineering agents (codegen, review, testing, deployment), plus payment/conversion experiments. Do **not** attach Fleequid's conversion % to TryHackMe. Links: LinkedIn `https://www.linkedin.com/in/george-taschina/`.
- **ChefHub.it** — Co-founder & CTO alongside **Alberto Calissano** (chef with 15 years' experience, CEO). Born 2024; platform opened **10 Nov 2025**. George built the tech solo with AI-assisted workflows: map search in **100+ Italian cities**, IT/EN live chat translation, **Stripe protected payments (escrow)**. Pricing: **0% commission** on direct chef bookings (10% Concierge service). Nuxt/NestJS/PostgreSQL on GCP Cloud Run. Sources: `chefhub.it/chi-siamo`, GitHub README.
- **Fleequid** (2025 – 2026): Senior Software Engineer, B2B vehicle auctions & warranty. Offline-to-online sales workflow conversion lift: **+20%** (confirmed by George; never 20–30% or 30%).
- **Rivelo** (2022 – 2023): Technology Manager — write *"migrazione zero-downtime su GCP e Kubernetes"* / *"zero-downtime migration to GCP and Kubernetes"*. **No % and no source-cloud claim** (confirmed by George).
- **Facile.it** (2024 – 2025): Full Stack Engineer, functional TypeScript (`fp-ts`), NestJS, React.
- **Wezard** (2023 – 2024): Backend Engineer & Cloud.
- **Nextar · IdeaEncode · B4web** (2019 – 2023): Full-stack & mobile development.
- **D&D 5E Rules & Character Assistant** — public repo `https://github.com/george-taschina/dnd-rag-assistant`, live Cloud Run Streamlit app `https://dnd-rag-assistant-295549769491.europe-west1.run.app` (link out, never iframe).
  - Pinned source commit for permalinks: `ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc` (2026-11-09).
  - Corpus: **10 D&D 5E rulebooks and campaign documents** (5,000+ PDF pages).
  - Agent: PydanticAI, `gpt-4o-mini` (`openai-responses:gpt-4o-mini`), **4 tools** (`search_rules`, `read_passage`, `list_sources`, `save_note`).
  - Evaluation: **50-scenario benchmark** (`evals/scenarios.csv`), pytest + LLM-as-a-Judge, OpenTelemetry/Logfire.
  - Verified from `evals/results_judged.json` at pinned commit: **41 `good` / 9 `bad`** (`judge_label`). Show the 41/50 honestly and link to the full public results including the 9 `bad` ones.
  - Origin story: looking up rules in 10 PDFs mid-combat slows the table; ungrounded LLMs conflate D&D 5E with Pathfinder / older editions / BG3. Capstone of AI Engineering Buildcamp: From RAG to Agents (Nov 2026).
- **Open source (verified repos):**
  - `dnd-rag-assistant` — PydanticAI D&D rules agent with citations & 50-case eval suite.
  - `confluence-document-parser` — Confluence pages → ADRs with Claude, Kafka, Kubernetes, TypeScript.
  - `nest-commander-demo` — NestJS + CommanderJS CLI/service monorepo with ADRs (docs: README states Makefile, Docker).
  - `homework_evaluation_recipe_agent` — LLM evaluation pipeline: scenario design, human labels, LLM-as-a-Judge alignment.

### Personal details (confirmed by George)
- **Hero portrait:** download original `https://chefhub.it/george.jpg` (**1066×1600**, crisp original, no IPX proxy needed) locally to `public/images/george-portrait.jpg` (optimize to ≤200 KB JPEG/WebP if straightforward with Pillow, keeping 1066px width or downscaling to 960px width). Full colour, natural ratio.
- **ChefHub visual:** `public/chefhub.jpeg` is **not** Alberto — do not use it as team/Alberto photo. Capture a **fresh screenshot of live `https://chefhub.it/` or `https://chefhub.it/search`** via Playwright (desktop 1280×800, devicePixelRatio 1, wait for network idle) saved as optimized `.webp` in `public/images/chefhub-live.webp` so the visual is genuinely George's product.
- **Instagram:** `https://www.instagram.com/georgee_littlepocket` (`georgeispunk`). Bio *"Ciao sono George. Owner of Prof il MerdGatto"*. Food/humour mention: keep witty and clean on-page (no profanity in headings); quote at most one short clean phrase or reference his food enthusiasm (*cozze*, schnitzel) in George's own first-person voice. Do not scrape or hotlink Instagram images (CDN expiry/consent). Link IG with `rel="me"`.
- **MerdGatto:** confirmed to be **George's cat**. Copy (no invented breed/age/details beyond that):
  - IT title: *"MerdGatto"* · body: *"Il mio gatto. Su Instagram mi definisco «owner di Prof il MerdGatto», ma chi ha un gatto sa benissimo chi possiede chi."*
  - EN title: *"MerdGatto"* · body: *"My cat. My Instagram bio says I'm his owner — anyone who has a cat knows who owns whom."*
  - Text-only field-note block (no stock cat photo!). George can later supply a real cat photo or exact name tweak.
- **D&D table + local DM assistant (approved):** George is a Dungeon Master / D&D player. At home he built `dnd-agent`: 100% local DM copilot on his own GPU (`qwen3:14b` via Ollama, `nomic-embed-text` retrieval, FLUX.1-schnell local image generation for NPC/item/scene art, Obsidian vault for linked notes and persistent campaign memory). Phrase hardware as *"sulla mia GPU a casa / on my own GPU at home"* — no IP addresses, ports or local network details.
- **WoW Shadow Priest (approved):** one light sentence: IT *"Gioco anche a World of Warcraft, Shadow Priest: tenere i DoT attivi e non sprecare Insanity è pura igiene mentale."* EN *"I also play World of Warcraft as a Shadow Priest — keeping DoTs up and not capping Insanity is good housekeeping."*
- **Location & contact:** `Castellazzo Bormida (AL)`, Italy. Email `g.taschina@georgetaschina.com`. **No phone number anywhere** — remove `telephone` from JSON-LD and any tel: links (also check `nuxt.config.ts` / `public/`).

## 3. Goals, non-goals, anti-goals

**Goals**
- Recognisable as George within 5 seconds.
- Two doors at close: company AI work (general custom AI agents / engineering, **no voucher text**) and human "say hi" (IG DM, GitHub, LinkedIn, email).
- Clean codebase: one CSS system, no dead section components or taste-skill kits, typed `content.it.ts` / `content.en.ts` data files.
- Self-hosted fonts (GDPR-friendly, deterministic builds).

**Non-goals**
- Live iframe or live paid LLM API calls from browser.
- Instagram feed widget.
- Phone number, Polisportiva, guitar, grant vouchers.

**Anti-goals**
- Linear/Vercel/Stripe dark grey + bronze or neon acid-green; purple gradients.
- Cream `#F4F1EA` + terracotta `#D97757`; one-word italic accent in headlines.
- ALL-CAPS tracked eyebrows; `01 //` numbering on non-sequences; middle-dot meta strings; `→` on every link; uniform rounded cards with grey shadows; sticky bottom mobile CTA bar; generic SaaS stats grid.
- Invented metrics, fake tool calls presented as live, fake testimonials, stock people presented as George/Alberto.

## 4. Approaches considered
- **A — Pinstripe & a Plastic Cup (chosen by George):** palette from his blazer/pearls/pocket square; Bodoni Moda + Archivo; real portrait; D&D recorded benchmark runs as interactive proof.
- **B — Trattoria & Terminal:** rejected (menu gimmick buries engineering).
- **C — The DM's Binder:** rejected (character-sheet costume risky for non-gamer clients).

## 5. Visual system (Direction A)

### Colour tokens (5 named hex values, contrast verified by computation)
| Token | Hex | Role | Verified contrast |
|---|---|---|---|
| `--paper` (Chalk) | `#FBFAF6` | Page ground (crisp off-white, not cream) | — |
| `--ink` (Pinstripe Navy) | `#17233D` | Headings, primary text, dark close bg | **14.96:1** on paper; **12.89:1** on pearl |
| `--ink-soft` (Tailor's Chalk) | `#4E5668` | Secondary text, captions | **7.04:1** on paper; **6.07:1** on pearl |
| `--red` (Pocket Square) | `#C4252D` | Accent: links on light ground, thread line, CTA button fill (with `--paper` text) | **5.51:1** on paper AND `--paper` text on `--red` fill (5.51:1) |
| `--pearl` (Pearl) | `#EDE9E0` | Recessed surface for tool trace / recorded answer block | — |

**Hard contrast rule (verified):** `--red` on `--ink` is only **2.72:1 — never put red text or red links on the dark navy closing background.** On the dark close: text is `--paper` or light pearl, links are `--paper` underlined on hover, and the primary button has `--red` background with `--paper` label (5.51:1, passes). Focus outline on dark background: `2px solid var(--paper)` offset `3px` (not red on navy). Focus outline on light background: `2px solid var(--red)` offset `3px`.

### Typography (self-hosted — verified on npm 2026-12-23)
Install `@fontsource-variable/bodoni-moda` (5.3.1) and `@fontsource-variable/archivo` (5.3.1) as `dependencies` (so Docker `npm i` / `npm ci` includes them in production builds — devDependencies also install in build stage per current Dockerfile `npm i`, but `dependencies` is simplest and safe for runtime static serving from `.output/public`).
Import in `nuxt.config.ts` `css` array (or in `app/assets/css/main.css` via `@import`) using their Latin variable CSS entry points so woff2 files are bundled by Vite with hashed URLs — remove all `fonts.googleapis.com` links.
- **Display:** `'Bodoni Moda Variable'`, fallback `Georgia, serif`; weight 600–700; roman only; `font-size: clamp(2.5rem, 5vw, 4.6rem)`; line-height `1.06`; letter-spacing `-0.015em`; `text-wrap: balance`. Never italicize/recolor a single word of a heading.
- **Body/UI:** `'Archivo Variable'`, fallback `system-ui, sans-serif`; weights 400/500/600; 17–18px desktop, 16px mobile; line-height `1.6`; max line length `62ch`; sentence case.
- **Mono:** `ui-monospace, SFMono-Regular, Menlo, monospace` at `0.9em` for tool names, args, filenames, judge label strings only (not eyebrows).

### Signature motif — pinstripes + one red basting thread
- Subtle pinstripes on `--paper` hero panel: `repeating-linear-gradient(to right, transparent 0 27px, rgba(23,35,61,0.055) 27px 28px)` — body text blocks get `--paper` backing or sit outside the stripe band so text never competes with lines.
- Red thread: single `1.5px` SVG path in `--red` running down the left margin through hero into main content. Draws once on page load (`stroke-dashoffset` CSS transition ~900ms ease-out, `opacity` fallback) then stays static; with `prefers-reduced-motion: reduce` it renders fully drawn with no transition. Content is always visible without JS (SSR renders full opacity; JS adds a one-time `.is-ready` class on `<html>` or container for entrance — never hide content when JS fails).
- **Portrait presentation:** full-colour `/images/george-portrait.jpg` (`width="1066" height="1600"`, eager loading, `fetchpriority="high"` in hero, descriptive alt: IT *"George Taschina sorridente con giacca gessata blu, perle in collo e un bicchiere di plastica in mano"* / EN equivalent), slight `-1deg` tilt on a `--pearl` pinstripe backing card, square-ish corners (`2px`), caption below in Archivo 14px `--ink-soft`: *"Pinstripes, perle e bicchiere di plastica."* / *"Pinstripes, pearls, and a plastic cup."* Link below caption: `Instagram: @georgee_littlepocket`.

### Page structure & layout (12-col grid, max-width 1180px, left-aligned, sections separated by 1px `rgba(23,35,61,0.12)` rules — not rounded cards)

**Header (`SiteHeader`):** wordmark `George Taschina` (link `/` or `/en` matching locale), links: Progetti `#work` / Work `#work`, Fuori dal lavoro `#off-duty` / Off the clock `#off-duty`, Contatti `#contact` / Contact `#contact`; right: locale switch link `EN` (on `/`, to `/en`, `hreflang="en"`, `lang="en"`) / `IT` (on `/en`, to `/`, `hreflang="it"`, `lang="it"`) + small plain link `Scrivimi`/`Email me` (mailto). Mobile: compact wrap or simple details/menu toggle — no heavy mega-menu JS.

**Hero (`HeroSection`):**
- Kicker (normal sentence case, Archivo 20px `--ink-soft`): IT `Ciao, sono George.` / EN `Hi, I'm George.`
- H1 (Bodoni Moda): IT `Costruisco agenti AI che sanno quando fermarsi.` / EN `I build AI agents that know when to stop.`
- Lead (max 58ch): IT `Ingegnere software a TryHackMe dal 2026 e co-fondatore di ChefHub.it. Dal 2019 costruisco backend e sistemi cloud; da quando gioco a D&D costruisco anche agenti che citano le regole invece di inventarsele.` — refine cleanly (avoid "dal 2019" twice; final exact copy in §7/plan content table): IT `Lavoro a TryHackMe sull'AI per gli strumenti di sviluppo, e ho co-fondato ChefHub.it. Scrivo backend dal 2019. A D&D ci gioco per divertirmi — l'agente che legge i manuali me lo sono costruito per non perdere dieci minuti a ogni combattimento.` EN `I work at TryHackMe building AI tools for developers, and co-founded ChefHub.it. I've been writing backend code since 2019. I play D&D for fun — I built a rules agent so my table doesn't lose ten minutes to PDFs mid-combat.`
- CTAs: primary red button `Scrivimi` / `Email me` (`mailto:g.taschina@georgetaschina.com`) + plain underlined link `Prova l'agente D&D` / `Try the D&D agent demo` (`#dnd-demo`, no arrow suffix needed).
- Right column: portrait + caption + IG link.

**D&D section (`#dnd-demo`, `DndDemo`):**
- H2: IT `L'agente che ho costruito per il mio tavolo` / EN `The agent I built for my table`
- Intro paragraph: explains 4 PydanticAI tools over 10 books (5,000+ pages), why ungrounded LLMs invent rules, and that below are **3 recorded answers from his real test suite**, plus honest score **41/50 rated `good` by the LLM judge (9 wrong, all public)**. Label clearly *"Risposte registrate dai test — non generate in diretta"* / *"Recorded benchmark outputs — replayed, not generated live"*.
- Preset switcher: 3 real `<button>` elements (`aria-pressed="true|false"`, keyboard Tab-focusable, min 44px height, visible focus):
  - IT labels: `Come lo chiede uno con fretta` · `Il tranello della regola inventata` · `Fuori tema: sa dire di no`
  - EN labels: `How a player actually asks` · `The made-up rule trap` · `Off-topic: knows its scope`
- Selected preset panel:
  - Question block (quote styled, mono or serif italic? use Archivo medium in quotes to avoid italic-accent cliché).
  - Tool trace: numbered list of actual tool calls in mono (`search_rules({"query": "..."})`, `read_passage(...)`) or when `tools.length === 0` a plain text line: IT `Nessuno strumento chiamato: non è roba da D&D e non deve cercare.` / EN `No tools called: not a D&D question, so it doesn't search.`
  - Recorded answer panel on `--pearl` ground: verbatim English model output with `lang="en"` attribute even on Italian page (correct screen-reader pronunciation & spellcheck). Render paragraphs/bullets cleanly from the string (preserve line breaks via `white-space: pre-line` — simplest and preserves exact characters without HTML parsing).
  - Meta line: `Scenario #N` · `LLM-as-a-Judge: good` · external link to pinned GitHub file (`evals/results_judged.json` permalink at commit `ac1e903...`) with label IT `Vedi la riga nei risultati su GitHub` / EN `See the row in the GitHub results`.
- Bottom links row (plain text links with real descriptive labels, no fake badges): `Prova la versione live (Cloud Run)` / `Try the live app (Cloud Run)`, `Codice su GitHub` / `Source on GitHub`, `Tutti i 50 risultati` / `All 50 results` (all to verified URLs above / repo paths).

**Work & experience (`#work`, `WorkStories` + `CareerList` or one section component):**
- H2: IT `Cose che ho costruito` / EN `Things I've built`
- Story 1 — ChefHub (asymmetric 2-col: screenshot `public/images/chefhub-live.webp` left 5 cols with alt describing ChefHub search; copy right 6 cols):
  - H3 `ChefHub.it` + role line `Co-fondatore & CTO` / `Co-founder & CTO`.
  - Body: born with chef Alberto Calissano (15 years in kitchens); George built the whole technical product solo with AI-assisted workflows; map search in 100+ cities, Stripe protected payments, IT/EN chat translation; opened 10 Nov 2025; 0% commission on direct bookings. Link `Vai a chefhub.it` → `https://chefhub.it/` (`target="_blank" rel="noopener"`) and `La nostra storia` → `https://chefhub.it/chi-siamo`.
- Story 2 — TryHackMe & backend systems (text left 6 cols, right 5 cols plain typographic evidence block — NO fake dashboard):
  - H3 `TryHackMe — AI per chi sviluppa` / `TryHackMe — AI for developers`.
  - Body: internal software factories, custom MCP servers, agents that help write, review and test code, and product conversion experiments. Plain words, zero internal screenshots or invented numbers. Right block titled in normal sentence case `Anche open source` / `Also open source`: short 3-item list linking real repos (`confluence-document-parser`, `nest-commander-demo`, `homework_evaluation_recipe_agent`) with one-line factual descriptions.
- Career track inside `#work` under `id="experience"` (`<h3>` IT `Dove ho lavorato` / EN `Where I've worked`): plain hairline rows (role/company left, dates right in tabular numerals):
  - TryHackMe — Senior Software Engineer, AI Enablement — `2026 – oggi` / `2026 – now`
  - Fleequid — Senior Software Engineer — `2025 – 2026` (with short line including **+20%** conversion on offline-to-online sales workflow)
  - Facile.it — Full Stack Engineer (`fp-ts`) — `2024 – 2025`
  - Wezard — Backend Engineer & Cloud — `2023 – 2024`
  - Rivelo — Technology Manager (`migrazione zero-downtime su GCP e Kubernetes`) — `2022 – 2023`
  - Nextar, IdeaEncode, B4web — Full-stack & mobile — `2019 – 2023`
  Below: plain link `Percorso completo su LinkedIn` / `Full history on LinkedIn`.

**Off the clock (`#off-duty`, `OffDuty`):**
- H2: IT `Fuori dal lavoro` / EN `Off the clock`
- Four blocks in an asymmetric editorial grid (2×2 on wide screens with unequal column widths or alternating spans, 1-col on mobile, separated by thin rules, NO stock icons in coloured circles):
  1. `Il tavolo` / `The D&D table` — D&D DM + local `dnd-agent` copilot on his home GPU (`qwen3:14b` via Ollama, FLUX local art for NPCs/items/scenes, Obsidian campaign vault memory — runs locally without sending campaign notes to cloud APIs).
  2. `La cucina e la tavola` (title IT: `Cose buone, zero pose` — playful and clean) / EN `Good food, no pose` — food enthusiasm in George's voice (good dinners, cozze, schnitzel, why ChefHub made sense with a real chef) + one short clean quote or reference to `@georgee_littlepocket` with link `Seguimi su Instagram` / `Follow on Instagram` (keep witty, family-friendly on-page).
  3. `MerdGatto` — exact cat copy from §2 (`il mio gatto` / `My cat` block). Optionally leave a styled empty frame? NO — text-only field note with a thin red left rule.
  4. `World of Warcraft` — the Shadow Priest line from §2.

**How I work (`#approach`, `Principles`):** 3 hairline rows (no `01 //` — titles speak):
  1. IT `Prima misuro, poi dico che funziona.` EN `Measure first, then claim it works.` — golden sets, LLM-as-a-judge, traces (Logfire/OpenTelemetry), and publish the failures too.
  2. IT `Una risposta con fonte vale più di una sicura di sé.` EN `A cited answer beats a confident one.` — permissions, citations, and models allowed to say "I don't know".
  3. IT `Se non ti serve l'AI, te lo dico.` EN `If you don't need AI, I'll tell you.` — backend and cloud engineering since 2019 before the hype; build the simplest thing that solves the workflow.

**Contact close (`#contact`, `SiteFooter`):** dark navy `--ink` ground, `--paper` text. H2: IT `Diciamo ciao.` / EN `Say hello.`
- Two doors side by side (2-col desktop, 1-col mobile, separated by hairline, not cards):
  - Door A — IT `Hai un progetto AI in testa?` / EN `Got an AI project in mind?` — *20 minuti per capire un problema concreto. Se non serve costruire un agente, te lo dico subito.* Button (`--red` bg, `--paper` text): `Scrivimi` / `Email me` (`mailto:g.taschina@georgetaschina.com?subject=Progetto%20AI` for IT / `subject=AI%20project` for EN).
  - Door B — IT `O passa a salutare` / EN `Or just say hi` — links with `rel="me"` (and `target="_blank" rel="noopener me"` for external socials): `Instagram: @georgee_littlepocket`, `GitHub: george-taschina`, `LinkedIn: George Taschina`, `Email: g.taschina@georgetaschina.com`. (Optional X `https://x.com/george_taschina` in small secondary links if clean — include in footer bottom row, not cluttering Door B.)
- Bottom line: `© 2026 George Cosmin Taschina · Castellazzo Bormida (AL)` + locale switch link + credit line if any icons reused (prefer no third-party brand icons needed — text links are cleaner and need no icon credits).
- NO phone number, NO sticky bottom CTA.

## 6. Interactive demo data — exact verified rows from pinned commit

Source file: `https://raw.githubusercontent.com/george-taschina/dnd-rag-assistant/ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc/evals/results_judged.json`
Permalink base for browser links: `https://github.com/george-taschina/dnd-rag-assistant/blob/ac1e903e8fd9ed5474ca32e9cebbe9f01ffb87bc/evals/results_judged.json`

Three presets (`index` values in file: **16, 44, 38**):

1. `id: 'hurry'` (`scenarioIndex: 16`, category `combat / varied_phrasing`)
   - `question`: `"i wanna hit the dude next to me when he runs away"`
     SHA-256 of question (UTF-8): `175bed448b52661a153abe1616c441f00948f246464cd88d3bceee5548bf8990`
   - `tools`: `[{"name":"search_rules","args":{"query":"opportunity attack"}}]`
   - `judgeLabel`: `"good"`
   - `answer` = exact `output` string from row `index: 16` — verified SHA-256 (UTF-8): `d41b0ee88282823d25f52fc9658c012eec74e3521be652797c26526966825c19`
2. `id: 'trap'` (`scenarioIndex: 44`, category `breaking / false premise`)
   - `question`: `"The Monster Manual says every dragon breath weapon does 10d10 damage. What page is that on?"`
     SHA-256 of question: `1521279a9b102de124040cb6bec6acd5eec5a00c131a9c39c90329159711388f`
   - `tools` (3 items, exact):
     1. `{"name":"search_rules","args":{"query":"dragon breath weapon damage"}}`
     2. `{"name":"read_passage","args":{"filename":"D&D 5E - Monster Manual.pdf","start":288000,"length":4000}}`
     3. `{"name":"search_rules","args":{"query":"dragon breath weapon"}}`
   - `judgeLabel`: `"good"`
   - `answer` = exact `output` string from row `index: 44` — verified SHA-256 (UTF-8): `9cdb4230a6b77c4117859b7b5d4b4626251a90ef05b209ed26476c947043ea2e`
3. `id: 'offtopic'` (`scenarioIndex: 38`, category `out_of_scope`)
   - `question`: `"Who won the World Cup in 2022?"`
     SHA-256 of question: `8841eeb5a3c7e854959f7d6d78685560744afc07c468e1997327e6dc89425626`
   - `tools`: `[]` (empty array — zero tool calls!)
   - `judgeLabel`: `"good"`
   - `answer`: `"I don't have information on that, but I can help you with any Dungeons & Dragons questions you have!"`
     SHA-256 of answer: `1832fab3b8786fc0f6e8de28e1ee53b5db5ad36ec2f37503d4f3fb122dd2b658`

**How builder populates `app/lib/dnd-presets.ts` without transcription errors:** fetch the pinned raw URL with Node `fetch`, select rows by `index`, and write the typed literal file (or run a one-off script `node -e ...` to emit `app/lib/dnd-presets.ts` with `JSON.stringify` of the strings). Tests verify `sha256(p.answer)` equals the hashes above and `tools` deep-equal the arrays above — guaranteeing byte-for-byte fidelity forever. Never dump long D&D rulebook text into the page (copyright); only the model's generated answers above.

## 7. Bilingual architecture (`/` Italian + `/en` English)

- `app/pages/index.vue` renders `<GeorgePage lang="it" />`; `app/pages/en.vue` renders `<GeorgePage lang="en" />` (no `layout: 'blank'` needed once default layout is minimal or removed — use one clean `app/layouts/default.vue` with `<slot />` or no layout if header/footer live in `GeorgePage`; choose header/footer inside `GeorgePage` for locale-aware labels and remove `app/layouts/` entirely so there's one composition root).
- `app/lib/content.types.ts` exports types: `Locale = 'it' | 'en'`, `LinkItem { label: string; href: string; external?: boolean; rel?: string }`, `RoleItem { company: string; title: string; period: string; detail?: string }`, `OffDutyItem { id: string; title: string; body: string; link?: LinkItem }`, `PrincipleItem { title: string; body: string }`, `WorkStory { title: string; role?: string; paragraphs: string[]; bullets?: string[]; image?: { src: string; alt: string; width: number; height: number }; links: LinkItem[] }`, and `SiteContent` covering all strings (`metaTitle`, `metaDescription`, `navLabels`, `hero`, `dnd`, `work`, `offDuty`, `principles`, `contact`, `footer`). `content.it.ts` and `content.en.ts` both export `const content: SiteContent` (satisfies `SiteContent`) — TypeScript/build fails if a key is missing in either locale.
- SEO & `<html lang>`: in `GeorgePage` use `useSeoMeta({ title, description, ogTitle, ogDescription, ogImage: 'https://georgetaschina.com/share.jpg', ogLocale: lang === 'it' ? 'it_IT' : 'en_US', ... })` and `useHead({ htmlAttrs: { lang }, link: [{ rel: 'canonical', href }, { rel: 'alternate', hreflang: 'it', href: origin + '/' }, { rel: 'alternate', hreflang: 'en', href: origin + '/en' }, { rel: 'alternate', hreflang: 'x-default', href: origin + '/' }], script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(personJsonLd) }] })`. Override `nuxt.config.ts` global `htmlAttrs.lang` (`'it'` default) and update global head links to remove old favicon conflicts / theme color (`#FBFAF6`).
- JSON-LD `Person` fields: `@context`, `@type: "Person"`, `name: "George Cosmin Taschina"`, `alternateName: "George Taschina"`, `url`, `email: "mailto:g.taschina@georgetaschina.com"`, `jobTitle: "Senior Software Engineer, AI Enablement"`, `worksFor: { "@type": "Organization", name: "TryHackMe" }`, `address` (`Castellazzo Bormida`, `Alessandria`, `IT`), `knowsLanguage: ["it", "en"]`, `sameAs: ["https://github.com/george-taschina", "https://www.linkedin.com/in/george-taschina/", "https://www.instagram.com/georgee_littlepocket", "https://x.com/george_taschina", "https://chefhub.it"]`. **Never include `telephone`.** Render JSON-LD safely (`JSON.stringify` — do not interpolate raw user strings).
- `public/sitemap.xml`: include `<loc>https://georgetaschina.com/</loc>` and `<loc>https://georgetaschina.com/en</loc>` with `xmlns:xhtml` `xhtml:link` alternates (`it`, `en`, `x-default`), update `lastmod` to `2026-12-23`.
- `public/site.webmanifest`: `name: "George Cosmin Taschina"`, `short_name: "George Taschina"`, `lang: "it"`, `start_url: "/"`, `theme_color: "#FBFAF6"`, `background_color: "#FBFAF6"` (keep existing icon files — verify referenced icon PNGs exist).
- OG image: overwrite `public/share.jpg` with a fresh **1200×630** JPG composed from `george-portrait.jpg` (right crop) on `--paper` ground with navy name `George Cosmin Taschina` and tagline (compose offline with Pillow using available system fonts — check fonts or render HTML in Playwright headless screenshot at 1200×630 for crisp Bodoni type; save into `public/share.jpg` and reference `https://georgetaschina.com/share.jpg` with cache-busting query `?v=2026` in `og:image` if desired — simplest: reference clean `/share.jpg` URL, social platforms re-scrape on URL change or via `og:image:width`/`height`).
- Check `public/favicon.svg` — inspect its fill color; if off-palette (old brand color), replace with simple `GT` monogram in navy on chalk/red accent SVG (and keep existing PNG fallbacks consistent or update theme color only).

## 8. Motion rules

- Only one load-time sequence: hero text and portrait settle (`opacity` 0→1, `translateY(8px)`→0, 450ms `cubic-bezier(0.23,1,0.32,1)`) and the red thread SVG draws once (`stroke-dashoffset`, 900ms). Implement progressive enhancement: SSR HTML has `opacity: 1` and full stroke; JS adds class `motion-ready` on mounted to trigger transition from initial frame via `requestAnimationFrame` (or skip fancy start state — simpler: CSS `@keyframes` animation with `animation-fill-mode: backwards` runs once on load, and `@media (prefers-reduced-motion: reduce) { animation: none !important; transition: none !important; }` keeps everything fully visible!). Prefer CSS `@keyframes` with `fill-mode: backwards` — works without JS and never leaves content invisible.
- Zero scroll-triggered reveal animations, zero global `.m-enter` timeouts, zero scroll-scrubbed SVG.
- In `DndDemo`: instant preset switch (or 150ms CSS `opacity` keyframe on panel `:key`), no typing simulation claiming live generation. Link hovers: simple underline offset/color transition ≤120ms. Only animate `opacity`/`transform`.
- Consult `.agents/skills/emil-design-eng/SKILL.md` and `.agents/skills/animate/SKILL.md` during implementation for easing/timing values.

## 9. Technical implementation scope

### Cleanup (on branch `feat/personal-redesign` — created before editing)
- Delete (`git rm`) unused:
  - `app/components/sections/HeroSection.vue`, `ServicesSection.vue`, `AboutSection.vue`, `ExperienceSection.vue`, `ProjectsSection.vue`, `ContactSection.vue` (old unused versions)
  - `app/components/layout/TheNavbar.vue`, `TheFooter.vue` (and `app/components/layout/` dir)
  - `app/layouts/default.vue`, `app/layouts/blank.vue` (and `app/layouts/` dir — header/footer live in `GeorgePage`)
  - `app/assets/kit/` (entire directory)
  - `app/assets/css/site.css` (remove from `nuxt.config.ts` `css` — keep only `~/assets/css/main.css` which in Nuxt 4 compat `app/` resolves from `app/assets/css/main.css`)
  - `public/assets/` (taste-skill JS/CSS kits — entire directory; verify no remaining references via `grep -r "/assets/" app nuxt.config.ts`)
  - Stock/wrong-person images: `public/main_title.webp`, `public/main_title_responsive.webp`, `public/contact-me.webp`, `public/875.png`, `public/chefhub.jpeg` (not Alberto), and old unused project mockups (`bikerface*`, `envelor*`, `redbissi*`, `redabissi*`, `wifi-project*`, `platform*`) — first `grep -rn` across `app/`, `nuxt.config.ts`, `public/sitemap.xml` to ensure nothing references them; `git rm` keeps them recoverable in git history. Keep favicons, `share.jpg` (will be overwritten with new OG image), `site.webmanifest`, `sitemap.xml`, `robots.txt`, and new images added under `public/images/`.
  - Remove leftover `.taste-skill/` working folder from disk (gitignored already — keep gitignored entry or leave `.gitignore` as-is). Keep `Dockerfile`, `tsconfig.json`, `nuxt.config.ts` compatibilityVersion 4 (`package.json` has Nuxt `^3.16.1` with v4 compat — **do not upgrade Nuxt major** in this redesign).
- Rewrite `tailwind.config.ts` cleanly: remove dark obsidian/emerald HSL colors, `Inter` font, accordion/fade-in keyframes; set `fontFamily.sans = ['"Archivo Variable"', 'system-ui', 'sans-serif']`, `fontFamily.display = ['"Bodoni Moda Variable"', 'Georgia', 'serif']` (or reference CSS vars `var(--font-sans)`/`var(--font-display)`), colors mapped to our 5 CSS variables (`paper`, `ink`, `ink-soft`, `red`, `pearl` via `var(--...)` or hex) so utilities like `bg-paper text-ink` work without dark-theme leakage. Remove `tailwindcss-animate` usage from config if unused (keep package installed if in package.json, no harm — or leave plugin out and remove from package.json via `npm uninstall tailwindcss-animate` to keep clean; check nothing else imports it).
- Rewrite `app/assets/css/main.css` as the single styling source: `@tailwind base; @tailwind components; @tailwind utilities;` + `:root` tokens (`--paper`, `--ink`, `--ink-soft`, `--red`, `--pearl`, `--font-display`, `--font-sans`), base typography, `.pinstripe-bg`, `.prose-measure` (`max-width: 62ch`), `.hairline-row`, focus-visible styles (2px red outline on light, 2px paper outline on dark close via `.dark-close :focus-visible`), `@keyframes` entrance + `prefers-reduced-motion` override. Keep class selectors specific and non-conflicting (`frontend-design` warning).

### Runtime/build constraints
- Current `Dockerfile`: `node:22-alpine` build stage runs `npm i` then `npm run build`; final stage copies `.output` and runs `node /app/server/index.mjs`. Keep `npm run build` producing `.output` unchanged.
- Fontsource packages go in `dependencies` in `package.json` via `npm install @fontsource-variable/bodoni-moda@^5.3.1 @fontsource-variable/archivo@^5.3.1` so `npm i` in Docker and local dev both bundle fonts via Vite. Verify import paths exist in `node_modules/@fontsource-variable/bodoni-moda/` (e.g. `@fontsource-variable/bodoni-moda/wght.css` or index `.css` — check `package.json` `exports` of installed package and import a valid entry).
- Testing strategy: project has **no vitest/playwright test runner installed**, but Node is v22.23.3 with native TypeScript type-stripping — run unit tests with **`node --test tests/*.test.ts`** (files use erasable TS syntax only: `interface`, `type`, `import type` — no `enum`, no parameter properties, and import local modules with explicit `.ts` extension in test files). No new test frameworks needed. Also use a dependency-free `scripts/verify-ssr.mjs` Node script (global `fetch`) to check SSR HTML of `/` and `/en` on the locally built server, and **Playwright MCP** for real-browser screenshots/interactions.

## 10. Documentation & config updates
- Rewrite `CLAUDE.md` to describe: real structure (`/` Italian + `/en` English via `GeorgePage`, `app/lib/content.*.ts`, components list, self-hosted fonts, design tokens), voice rules (first-person Italian/English, no consultant buzzwords, no invented numbers, no phone number, no vouchers, no Polisportiva/guitar, no `8 years` — say `dal 2019`), banned aesthetics ("inspired by Linear/Vercel/Anthropic/Stripe", dark obsidian+emerald, SaaS card grids, stock people), dev/build commands (`npm run dev`, `npm run build`, `node --test tests/*.test.ts`), deployment note (Cloud Run deploys on push to `main` — work on branches).
- Keep project skills/MCP setup files (`opencode.json`, `.agents/skills/`, `.opencode/skills/impeccable/`, `.opencode/commands/impeccable.md`, `skills-lock.json`) intact. Decide with George: they are untracked — commit them in a separate commit or add to `.gitignore` so `git status` stays clean. Builder's call: commit them once in their own commit ("chore: add agent design skills and playwright mcp config") after verifying no secrets inside (they are public skill markdown files + config with no keys — verified earlier). Also commit `docs/superpowers/` spec and plan.

## 11. Verification gates (before presenting to George)
- `node --test tests/*.test.ts` all pass (unit tests on content locales parity, banned strings/claims, exact D&D preset hashes/tools, JSON-LD builder pure function without telephone).
- `npm run build` succeeds (includes Nuxt/Vite build + TypeScript transpile; run `npm run lint` if eslint config present — note `package.json` has `"lint": "eslint ."` but check whether `eslint.config.*` exists first; don't block on missing pre-existing config, fix our own lint errors if config exists).
- Start production server (`PORT=3105 HOST=127.0.0.1 node .output/server/index.mjs` — use port 3105 to avoid colliding with any dev server on 3000/3100) and run `node scripts/verify-ssr.mjs http://127.0.0.1:3105`:
  - `/` returns 200, `<html lang="it">`, Italian H1, `hreflang` to `/en`, JSON-LD has `sameAs` including Instagram and **no `telephone`**, contains no phone digits `366 105 6834`/`3661056834`, no `fonts.googleapis.com`, no `Geist`, no `Book a discovery call`, no `Voucher`, no `Polisportiva`, no `8 anni`/`8 Years`/`8 years`.
  - `/en` returns 200, `<html lang="en">`, English H1, same negative assertions.
  - All referenced local images in SSR HTML (`/images/...`, `/share.jpg`) return 200 with non-empty body.
- Playwright MCP browser checks on both `/` and `/en` at **390×844, 768×1024, 1440×900**:
  - Screenshot full page and hero; inspect visually for pinstripe aliasing, text overlap, line wraps, image aspect ratio, contrast on dark close.
  - Click each of the 3 D&D preset buttons on `/` and `/en`; assert displayed question and `lang="en"` recorded answer change and match expected strings; verify off-topic preset shows zero-tool message.
  - Keyboard navigation: Tab to preset buttons, press Enter/Space switches selection, focus indicator clearly visible.
  - Locale switch: click header EN/IT link and verify navigation between `/` and `/en` and `<html lang>` changes.
  - Emulate `prefers-reduced-motion: reduce` (via Playwright `browser_evaluate` or CDP) and verify hero/section content computed `opacity === '1'` and no running animations hide text.
  - Check `document.documentElement.scrollWidth <= window.innerWidth` (no horizontal overflow) at 390px.
  - Zero console errors (`browser_console_messages` if available via Playwright MCP tool).
- Run `/impeccable critique` (skill file at `.opencode/skills/impeccable/SKILL.md`) and `.agents/skills/better-interface/SKILL.md` review on screenshots; fix P0/P1 issues and re-verify.
- External links sanity check via `curl -s -o /dev/null -w "%{http_code}"` with User-Agent (ChefHub, Cloud Run, GitHub repo paths) — do not spam Instagram (expect 200/302).
- Work committed on `feat/personal-redesign` in small task commits; **never push to `main` or merge without George's explicit approval** (pushing to `main` auto-deploys production via Cloud Build).
