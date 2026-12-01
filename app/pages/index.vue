<script setup lang="ts">
definePageMeta({ layout: 'blank' })

useSeoMeta({
  title: 'George Taschina: AI agents and RAG systems for product teams',
  ogTitle: 'George Taschina: AI agents and RAG systems for product teams',
  description:
    'Senior AI and software engineer building retrieval, agent and evaluation systems inside real products, with eight years of backend engineering behind them.',
  ogDescription:
    'Retrieval, agent and evaluation systems built inside real products. Eight years of backend engineering.',
  ogImage: 'https://georgetaschina.com/share.jpg',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

useHead({
  htmlAttrs: {
    lang: 'en',
    'data-type': 'software',
    'data-radius': 'sharp',
    'data-buttons': 'pill',
    'data-motion': '',
  },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..500&display=swap',
    },
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    { rel: 'stylesheet', href: '/assets/motion/motion.css' },
    { rel: 'canonical', href: 'https://georgetaschina.com/' },
  ],
  meta: [
    { name: 'theme-color', content: '#111111' },
    { name: 'site-kind', content: 'software' },
    { name: 'page-type', content: 'software' },
  ],
  script: [
    {
      tagPosition: 'head',
      innerHTML:
        "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
    },
    { tagPosition: 'head', src: '/assets/backgrounds/backgrounds.js' },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'George Cosmin Taschina',
        url: 'https://georgetaschina.com',
        email: 'mailto:g.taschina@georgetaschina.com',
        telephone: '+39 366 105 6834',
        jobTitle: 'Senior Software Engineer, AI Enablement and Growth',
        worksFor: { '@type': 'Organization', name: 'TryHackMe' },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Castellazzo Bormida',
          addressRegion: 'Alessandria',
          addressCountry: 'IT',
        },
      }),
    },
    { type: 'module', src: '/assets/system.js', tagPosition: 'bodyClose' },
    { type: 'module', src: '/assets/motion/motion.js', tagPosition: 'bodyClose' },
    { type: 'module', src: '/assets/layout/layout.js', tagPosition: 'bodyClose' },
    { type: 'module', src: '/assets/moments/moments.js', tagPosition: 'bodyClose' },
  ],
})
</script>

<template>
<!-- type: software
     deal: hero centred, nav nav--centre (re-dealt: nav-mega needs 6-12 feature pages; this is one page), close close-type, footer footer--dark, rhythm space, buttons pill, mark initial
     palette lunar-grey-bronze, pairing geist, radius sharp, effect painterly-landscape (hero only), moment counter-rolls
     The page is a stack of screens: the hero alone on the first, every other section and the footer one or two. -->

<header class="nav nav--centre">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo" href="#top"><span class="mark mark--initial" aria-hidden="true">G</span>George Taschina</a>
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item"><a class="nav__link" href="#work">Work</a></div>
      <div class="nav__item"><a class="nav__link" href="#build">Build</a></div>
      <div class="nav__item"><a class="nav__link" href="#experience">Experience</a></div>
      <div class="nav__item"><a class="nav__link" href="#contact">Contact</a></div>
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="mailto:g.taschina@georgetaschina.com?subject=Discovery%20call">Book a discovery call</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>

<main id="top">
  <section class="hero hero--centred" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text">
      <div class="hero__c">
        <a class="pill" href="#experience"><span>Senior Software Engineer</span><span class="muted">AI Enablement at TryHackMe</span></a>
        <h1 id="hero-h" aria-label="AI agents for product teams">AI agents for product teams</h1>
        <p class="hero__lead">I design, build and evaluate retrieval and agent systems inside real products, with the tests that prove they hold. 8 years of backend engineering behind them.</p>
        <div class="btn-row"><a class="btn btn--primary" href="mailto:g.taschina@georgetaschina.com?subject=Discovery%20call">Book a discovery call</a><a class="btn btn--secondary" href="#work">See the work</a></div>
      </div>
      <div class="hero__window" data-fx="painterly-landscape" data-fx-seed="7" role="img" aria-label="A knowledge assistant answering a policy question with the source clause cited">
        <div class="ly-piece d-win d-win--dark ui" aria-hidden="true">
          <div class="d-win__bar"><span class="d-win__dots"><i></i><i></i><i></i></span><span><b>People handbook</b> · §4.2</span><span class="sp"></span><span>Confluence · 1,204 pages</span></div>
          <div class="d-win__body">
            <div class="inbox">
              <div class="q">Search</div>
              <div class="t is-on"><i style="background:#a08672">PB</i><b>People handbook</b><time>09:41</time><span>Parental leave, §4.2</span></div>
              <div class="t"><i style="background:#9fd3b5">EN</i><b>Engineering notes</b><time>09:33</time><span>On-call rotation, §2.1</span></div>
              <div class="t"><i style="background:#a9c4f0">FN</i><b>Finance policies</b><time>09:12</time><span>Expense limits, §7</span></div>
            </div>
            <div class="convo">
              <div class="d-chat">
                <div class="d-msg d-msg--me">How long is parental leave for the Turin office?<small>09:41</small></div>
                <div class="d-tool" data-step>Searching 1,204 pages, filtered to the Turin ACL</div>
                <div class="d-msg d-msg--bot" data-step>Twelve weeks at 80% pay, then six weeks unpaid. Both parents, from the first day.<small>Cited · §4.2</small></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div></div>
  </section>

  <section class="section" id="work" aria-labelledby="work-h">
    <div class="wrap">
      <div class="grid">
        <div class="span-5"><h2 id="work-h">Selected work: agent answers, cited to the clause they came from</h2></div>
        <div class="span-6 start-7"><p class="t-lead">The assistant reads the document, keeps the permissions of the person asking, and links each sentence back to the section it took. <a class="link" href="#build">See how it is built</a></p></div>
      </div>
      <div class="ui app fill" role="img" aria-label="A document review window: a list of handbook pages beside an open policy page with a flagged clause">
        <div class="app__pane app__pane--list">
          <div class="ui ui-panel ui-win" data-ui="window" data-open="Open" data-work="Reading" data-done="Checked">
            <div class="ui-win__bar">
              <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ui-win__crumb">Workspace <i>/</i> <b>Policies</b></span>
              <span class="ui-spacer"></span>
              <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
            </div>
            <div class="ui-win__body">
              <nav class="ui-win__side" aria-hidden="true">
                <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>Pages<em>24</em></span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>Checked</span>
                <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>Stale</span>
                <span class="ui-win__label">Spaces</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>People</span>
                <span class="ui-win__nav"><span class="ui-win__hash">#</span>Finance</span>
              </nav>
              <div class="ui-win__main">
                <div class="ui-win__cols" aria-hidden="true"><span>Page</span><span>Section</span><span>State</span><span>Age</span></div>
                <ul class="ui-win__rows">
                  <li class="ui-win__row"><span class="ui-avatar" data-tone="1">PH</span><span class="ui-win__who">People handbook</span><span class="ui-win__sub">Parental leave</span><span class="ui-win__st" data-st>Open</span><span class="ui-win__age">2m</span></li>
                  <li class="ui-win__row"><span class="ui-avatar" data-tone="3">EN</span><span class="ui-win__who">Engineering notes</span><span class="ui-win__sub">On-call rotation</span><span class="ui-win__st" data-st>Open</span><span class="ui-win__age">6m</span></li>
                  <li class="ui-win__row"><span class="ui-avatar" data-tone="4">FP</span><span class="ui-win__who">Finance policies</span><span class="ui-win__sub">Expense limits</span><span class="ui-win__st" data-st>Open</span><span class="ui-win__age">11m</span></li>
                  <li class="ui-win__row"><span class="ui-avatar" data-tone="2">HR</span><span class="ui-win__who">Hiring guide</span><span class="ui-win__sub">Interview loop</span><span class="ui-win__st is-you" data-st>Needs you</span><span class="ui-win__age">18m</span></li>
                  <li class="ui-win__row"><span class="ui-avatar" data-tone="5">SC</span><span class="ui-win__who">Security baseline</span><span class="ui-win__sub">Key rotation</span><span class="ui-win__st is-done" data-st>Checked</span><span class="ui-win__age">24m</span></li>
                  <li class="ui-win__row"><span class="ui-avatar" data-tone="3">OP</span><span class="ui-win__who">Onboarding</span><span class="ui-win__sub">First week</span><span class="ui-win__st is-done" data-st>Checked</span><span class="ui-win__age">31m</span></li>
                  <li class="ui-win__row"><span class="ui-avatar" data-tone="1">TR</span><span class="ui-win__who">Travel policy</span><span class="ui-win__sub">Rail bookings</span><span class="ui-win__st" data-st>Open</span><span class="ui-win__age">44m</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div class="app__pane app__pane--open" data-ui-loop>
          <div class="ui ui-doc" data-ui="doc">
            <article class="ui-doc__page">
              <div class="ui-doc__label">People handbook, revision 12</div>
              <div class="ui-doc__title">4. Parental leave</div>
              <div class="ui-doc__text">Leave starts on the first day of the month after the child arrives and runs for <mark class="ui-doc__mark is-on">twelve weeks at 80% pay</mark>.</div>
              <div class="ui-doc__text">Both parents are covered, including adoption. <mark class="ui-doc__mark" data-kind="Conflict" data-msg="The FAQ says fourteen weeks; the handbook says twelve." data-where="People FAQ, updated 3 October">Six weeks unpaid</mark> follow the paid period.</div>
              <div class="ui-doc__text">Requests go to the people team four weeks before the leave starts. The Turin office follows the national contract.</div>
              <div class="ui-doc__text">Returning parents may take four weeks at reduced hours, paid at the full rate.</div>
              <div class="ui-doc__text">Leave is not counted against annual holiday and cannot be carried over.</div>
            </article>
            <aside class="ui-doc__note ui-panel is-on" aria-live="polite">
              <div class="ui-doc__kind"><span class="ui-doc__dot"></span><span data-doc-kind>Conflict</span></div>
              <div class="ui-doc__msg" data-doc-msg>The FAQ says fourteen weeks; the handbook says twelve.</div>
              <div class="ui-doc__where" data-doc-where>People FAQ, updated 3 October</div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section g2" id="build" aria-labelledby="build-h" style="--hm:2">
    <div class="wrap">
      <div class="group">
        <div class="section-head">
          <h2 id="build-h">What I build: four parts of one agent system.</h2>
        </div>
        <div class="grid">
          <article class="card card--row card--open span-6">
            <h3>Agent retrieval, permissions attached</h3>
            <p>Hybrid vector and keyword search, filtered to the reader's access before a single chunk reaches the model.</p>
            <div class="panel" data-fx="painterly-landscape" data-fx-seed="21" data-fx-params='{"drift":0}'>
              <div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:400px;--ax:max(24px, 50% - 200px);--ay:48px;--ay-sm:16px" data-ui-loop>
                <div class="ui ui-panel ui-search" data-ui="search">
                  <div class="ui-search__field">
                    <svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>
                    <span class="ui-search__q"><span data-search-q>parental leave turin</span><i class="ui-search__caret"></i></span>
                    <kbd class="ui-search__kbd">Ctrl K</kbd>
                  </div>
                  <div class="ui-search__group">1,204 pages</div>
                  <ul class="ui-search__list" data-search-list>
                    <li class="ui-search__row is-sel"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg></span><span class="ui-search__t"><b>People handbook</b> §4.2</span><span class="ui-search__m">0.94</span></li>
                    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg></span><span class="ui-search__t"><b>People FAQ</b>, fourteen weeks</span><span class="ui-search__m">0.81</span></li>
                    <li class="ui-search__row"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 4.5h11v8h-11z"/><path d="m2.5 5 5.5 4 5.5-4"/></svg></span><span class="ui-search__t"><b>Turin contract</b>, art. 12</span><span class="ui-search__m">0.76</span></li>
                  </ul>
                  <div class="ui-search__foot"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> to move</span><span><kbd>Enter</kbd> to open</span></div>
                </div>
              </div></div>
            </div>
          </article>
          <article class="card card--row card--open span-6">
            <h3>Agent tools, typed and budgeted</h3>
            <p>Each tool is a schema with a budget and a fallback, so a bad call fails loudly instead of quietly.</p>
            <div class="panel" data-fx="painterly-landscape" data-fx-seed="34" data-fx-params='{"drift":0}'>
              <div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:360px;--ax:max(24px, 50% - 180px);--ay:48px;--ay-sm:16px">
                <div class="ui ui-panel ui-checks" data-ui="checklist">
                  <div class="ui-checks__head">
                    <div class="ui-title">Ticket 4182</div>
                    <span class="ui-spacer"></span>
                    <div class="ui-meta" data-checks-count>3 of 4 tools</div>
                  </div>
                  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.75"></i></div>
                  <ul class="ui-checks__list">
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Read the order</span></li>
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Check the tracking</span></li>
                    <li class="ui-check is-done"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Draft the reply</span></li>
                    <li class="ui-check"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">Send, after approval</span></li>
                  </ul>
                </div>
              </div></div>
            </div>
          </article>
        </div>
      </div>
      <div class="group">
      <div class="grid">
        <article class="card card--row card--open span-6">
          <h3>Agent tests, blocking releases</h3>
          <p>A golden set runs on every prompt and model change. Below the threshold, the build stops.</p>
          <div class="panel" data-fx="painterly-landscape" data-fx-seed="45" data-fx-params='{"drift":0}'>
            <div class="stage stage--fade-b"><div class="at-rise fit" style="--fit-max:320px;--ax:max(24px, 50% - 160px);--ay:48px;--ay-sm:16px">
              <div class="ui ui-panel ui-stat" data-ui="stat" data-to="0.94" data-suffix="">
                <div class="ui-stat__head">
                  <div class="ui-stat__top">
                    <span class="ui-stat__label">Answer accuracy</span>
                    <span class="ui-stat__range">1,204 cases</span>
                  </div>
                  <div class="ui-stat__line">
                    <span class="ui-stat__num" data-stat-num>0.94</span>
                    <span class="ui-stat__delta">+0.06</span>
                    <span class="ui-stat__sub">against the last release</span>
                  </div>
                </div>
                <div class="ui-stat__chart">
                  <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                    <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
                    <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
                    <g class="ui-stat__bars"></g>
                  </svg>
                  <div class="ui-stat__axis" aria-hidden="true"><span>v1.2</span><span>v1.3</span><span>today</span></div>
                </div>
              </div>
            </div></div>
          </div>
        </article>
        <article class="card card--row card--open span-6">
          <h3>Product experiments, measured</h3>
          <p>Experiments on paywalls and onboarding, read against the same event stream the product team already trusts.</p>
          <div class="panel" data-fx="painterly-landscape" data-fx-seed="58" data-fx-params='{"drift":0}'>
            <div class="stage stage--fade-b"><div class="at-corner" style="--ax:24px;--ay:40px">
              <div class="ui ui-notify" data-ui="notify">
                <ul class="ui-notify__list" data-notify-list>
                  <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 12.5V9M8 12.5V4M13 12.5V6.5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Paywall test B<time>now</time></span><span class="ui-note__body">Free to paid, +22% at day 7</span></span></li>
                  <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Onboarding step 3<time>2h</time></span><span class="ui-note__body">Activation up 8 points</span></span></li>
                  <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Checkout copy<time>1d</time></span><span class="ui-note__body">No measurable change</span></span></li>
                </ul>
              </div>
            </div></div>
          </div>
        </article>
      </div>
      <div class="build__foot">
        <p>All four run in production today, on one retrieval, tool and test stack.</p>
        <a class="link" href="#numbers">The figures behind it</a>
      </div>
      </div>
    </div>
  </section>

  <section class="section" id="numbers" data-moment="counter-rolls" aria-labelledby="numbers-h" style="--h:1">
    <div class="wrap">
      <div class="grid">
        <div class="span-6">
          <div class="section-head">
            <h2 id="numbers-h">In figures: eight years of engineering</h2>
          </div>
          <div class="stats">
            <div><p class="t-small">years building production backends</p><p class="t-stat">8</p></div>
            <div><p class="t-small">engineering roles since 2019</p><p class="t-stat">6</p></div>
            <div><p class="t-small">cloud platforms run in production</p><p class="t-stat">2</p></div>
            <div><p class="t-small">open-source Confluence parser</p><p class="t-stat">1</p></div>
          </div>
        </div>
        <div class="span-6 start-7">
          <h3>AI engineering certificates</h3>
          <ul class="rows">
            <li><span class="rows__name">AI Engineering Buildcamp, RAG to Agents</span><p>Maven, taught by Alexey Grigorev. Retrieval, agents, evaluation and tracing.</p><span class="rows__value">Nov 2026</span></li>
            <li><span class="rows__name">Computer Science coursework</span><p>University of Genoa, alongside full-time engineering roles.</p><span class="rows__value">2019 – 2023</span></li>
          </ul>
        </div>
      </div>
      <ul class="rows">
        <li><span class="rows__name">Based in</span><p>Castellazzo Bormida, Alessandria. Remote across Europe.</p><span class="rows__value">Italy</span></li>
        <li><span class="rows__name">Stack</span><p>TypeScript, Python, PostgreSQL, Kubernetes, Google Cloud, Kafka.</p><span class="rows__value">since 2019</span></li>
        <li><span class="rows__name">Open source</span><p><a class="link" href="https://github.com/george-taschina/confluence-document-parser">Confluence document parser, on GitHub</a></p><span class="rows__value">MIT</span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="experience" aria-labelledby="experience-h" style="--h:1;--hm:2">
    <div class="wrap">
      <div class="grid">
        <div class="span-6">
          <h2 id="experience-h">Experience: eight years of production engineering</h2>
          <p class="t-lead" style="margin-top:var(--s-3)">Backend and cloud architecture since 2019, now AI systems inside a product used by millions.</p>
          <ol class="rows" style="margin-top:var(--s-4)">
            <li><span class="rows__name">TryHackMe</span><p>Senior Software Engineer, AI Enablement and Growth.</p><span class="rows__value">2026 – now</span></li>
            <li><span class="rows__name">Fleequid</span><p>Senior Software Engineer, vehicle auctions and warranty.</p><span class="rows__value">2025 – 2026</span></li>
            <li><span class="rows__name">Facile.it</span><p>Full Stack Engineer, insurance and finance comparison.</p><span class="rows__value">2024 – 2025</span></li>
            <li><span class="rows__name">Wezard</span><p>Backend Engineer and Cloud Architect, GCP and AWS.</p><span class="rows__value">2023 – 2024</span></li>
            <li><span class="rows__name">Rivelo</span><p>Technology Manager, on-premises systems to GCP Kubernetes.</p><span class="rows__value">2022 – 2023</span></li>
            <li><span class="rows__name">Nextar, IdeaEncode, B4web</span><p>Full-stack and mobile engineer, then technical lead.</p><span class="rows__value">2019 – 2023</span></li>
          </ol>
          <p class="t-small" style="margin-top:var(--s-4)"><a class="link" href="https://www.linkedin.com/in/george-taschina/">Full history on LinkedIn</a></p>
        </div>
        <div class="span-6 start-7 tools__col">
          <h3>Engineering stack</h3>
          <ul class="tools ic-dark" role="img" aria-label="The tools George builds with: TypeScript, Python, PostgreSQL, Kubernetes, Google Cloud and Kafka">
            <li class="tools__row"><img class="ic" src="/assets/icons/typescript.svg" alt="TypeScript" width="32" height="32" loading="lazy">TypeScript</li>
            <li class="tools__row"><img class="ic" src="/assets/icons/python.svg" alt="Python" width="32" height="32" loading="lazy">Python</li>
            <li class="tools__row"><img class="ic" src="/assets/icons/postgres.svg" alt="PostgreSQL" width="31" height="32" loading="lazy">PostgreSQL</li>
            <li class="tools__row"><img class="ic" src="/assets/icons/kubernetes.svg" alt="Kubernetes" width="32" height="31" loading="lazy">Kubernetes</li>
            <li class="tools__row"><img class="ic" src="/assets/icons/google-cloud.svg" alt="Google Cloud" width="32" height="26" loading="lazy">Google Cloud</li>
            <li class="tools__row"><img class="ic ic-tall ic-ink" src="/assets/icons/kafka.svg" alt="Kafka" width="20" height="32" loading="lazy">Kafka</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="closing footer--dark ground-inverse" id="contact" style="--hm:2">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="grid">
        <div class="span-6">
          <h2 id="close-h">Contact: book a discovery call</h2>
          <p class="t-small muted">Twenty minutes, one workflow, a straight answer on whether it is worth building.</p>
          <a class="btn btn--primary btn--xl" href="mailto:g.taschina@georgetaschina.com?subject=Discovery%20call">Book a discovery call</a>
          <ol class="rows close__steps">
            <li><span class="rows__name">1. You describe the workflow</span><p>The document, the question and the answer you expect.</p></li>
            <li><span class="rows__name">2. I show a system that does it</span><p>Retrieval, tools and the test that proves it holds.</p></li>
            <li><span class="rows__name">3. You get a written scope</span><p>What to build, what it costs, what to measure.</p></li>
          </ol>
        </div>
        <div class="span-6 start-7">
          <ul class="rows close__facts">
            <li><span class="rows__name">Email</span><p><a class="link" href="mailto:g.taschina@georgetaschina.com">g.taschina@georgetaschina.com</a></p></li>
            <li><span class="rows__name">Phone</span><p><a class="link" href="tel:+393661056834">+39 366 105 6834</a></p></li>
            <li><span class="rows__name">Based in</span><p>Castellazzo Bormida, Alessandria</p></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="#top"><span class="mark mark--initial" aria-hidden="true">G</span>George Taschina</a>
          <p class="footer__lede">AI agents and RAG systems, built and evaluated.</p>
        </div>
        <div class="span-2 footer__col"><h3>Work</h3><ul><li><a href="#work">Cited answers</a></li><li><a href="#build">What I build</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Experience</h3><ul><li><a href="#experience">Roles</a></li><li><a href="#numbers">Certificates</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Contact</h3><ul><li><a href="mailto:g.taschina@georgetaschina.com">Email</a></li><li><a href="https://www.linkedin.com/in/george-taschina/" rel="me">LinkedIn</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Elsewhere</h3><ul><li><a href="https://github.com/george-taschina" rel="me">GitHub</a></li><li><a href="https://github.com/george-taschina/confluence-document-parser">Confluence parser</a></li><li><a href="#numbers">In figures</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 George Taschina &nbsp; Castellazzo Bormida, Alessandria &nbsp; Icons: SVG Logos, Gil Barbara (CC0); marks belong to their owners.</span>
        <div class="socials"></div>
      </div>
    </div>
  </div>
</footer>

<nav class="actionbar" aria-label="Quick actions">
  <a class="btn btn--primary" href="mailto:g.taschina@georgetaschina.com?subject=Discovery%20call">Book a discovery call</a>
</nav>

</template>
