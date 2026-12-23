import type { SiteContent } from './content.types'

export const content: SiteContent = {
  metaTitle: 'George Cosmin Taschina — Software & AI Engineer',
  metaDescription: 'Software engineer at TryHackMe and co-founder of ChefHub.it. AI agents that cite their sources, backend code since 2019, and a D&D table.',
  nav: {
    work: 'Work',
    offDuty: 'Off the clock',
    contact: 'Contact',
    emailCta: 'Email me',
    switchLabel: 'IT',
  },
  hero: {
    kicker: "Hi, I'm George.",
    title: 'I build AI agents that know when to stop.',
    lead: "I work at TryHackMe building AI tools for developers, and I co-founded ChefHub.it with a real chef. I've written backend code since 2019. I play D&D for fun: I built a rules agent so we stop losing ten minutes to PDFs mid-combat.",
    primaryCta: 'Email me',
    secondaryCta: 'Try my D&D agent',
    photoAlt: 'George Taschina smiling in a navy pinstripe blazer and pearl necklace, holding a plastic cup',
    photoCaption: 'Pinstripes, pearls, and a plastic cup.',
    igLinkLabel: 'Instagram: @georgee_littlepocket',
    igUrl: 'https://www.instagram.com/georgee_littlepocket',
  },
  dnd: {
    heading: 'The agent I built for my table',
    intro: 'A PydanticAI agent with 4 tools (search_rules, read_passage, list_sources, save_note) over 10 D&D 5E books: 5,000+ pages. I use it because there is no time to flip through PDFs mid-combat, and an ungrounded model sometimes invents rules or mixes editions.',
    recordedNotice: 'Outputs recorded from the real benchmark suite, replayed here (not generated live).',
    scoreLine: 'Latest full suite: 41 out of 50 scenarios rated good by the LLM judge, 9 wrong. All public in the repo.',
    presetLabels: {
      hurry: 'How a player actually asks',
      trap: 'The made-up rule trap',
      offtopic: 'Off-topic: knows its scope',
    },
    questionLabel: 'Question',
    toolsLabel: 'Tools called',
    noToolsText: 'No tools called: this is not a D&D question, so it does not search the rulebooks.',
    answerLabel: 'Recorded model answer',
    judgePrefix: 'LLM-as-a-Judge',
    githubRowLinkLabel: 'See the row in the GitHub results',
    liveAppLabel: 'Try the live app (Cloud Run)',
    sourceLabel: 'Source code on GitHub',
    allResultsLabel: 'All 50 results',
  },
  work: {
    heading: "Things I've built",
    openSourceHeading: 'Also open source',
    stories: [
      {
        // Source: https://chefhub.it/chi-siamo and https://github.com/george-taschina
        id: 'chefhub',
        title: 'ChefHub.it',
        role: 'Co-founder & CTO',
        paragraphs: [
          'ChefHub started with Alberto Calissano, a chef with 15 years in professional kitchens, and a simple idea: bring a private chef to your home without hidden commissions.',
          'I built the entire technical product solo, working with AI-assisted workflows from day one: map search across 100+ Italian cities, protected Stripe payments, and live Italian–English chat translation. The platform opened on 10 November 2025.',
        ],
        bullets: [
          '0% commission when you book a chef directly (10% with the Concierge service).',
          'Verified chefs with prices, cuisines and reviews shown on their profiles.',
          'TypeScript, NestJS, Nuxt, PostgreSQL, deployed on Google Cloud Run.',
        ],
        image: {
          src: '/images/chefhub-live.webp',
          alt: 'ChefHub.it private chef search showing Italian city map and chef profiles',
          width: 1280,
          height: 800,
        },
        links: [
          { label: 'Visit chefhub.it', href: 'https://chefhub.it/', external: true, rel: 'noopener' },
          { label: 'The story of ChefHub', href: 'https://chefhub.it/chi-siamo', external: true, rel: 'noopener' },
        ],
      },
      {
        // Source: https://github.com/george-taschina README
        id: 'tryhackme',
        title: 'TryHackMe — AI for developers',
        role: 'Senior Software Engineer, AI Enablement',
        paragraphs: [
          'At TryHackMe I build the AI systems that help engineering teams ship software: internal software factories, MCP servers that connect the tools we already use, and agents that help write, review and test code.',
          'A big part of my job is checking whether these things actually work — product experiments and conversion metrics measured on the same event stream the product team already trusts.',
        ],
        bullets: [
          'Internal software factories and Model Context Protocol integrations.',
          'Agents for code generation, review and testing with clear boundaries.',
          'Product experiments measured against real user behaviour.',
        ],
        repos: [
          { name: 'confluence-document-parser', description: 'Event-driven pipeline turning Confluence pages into ADRs with Claude, Kafka and Kubernetes.', href: 'https://github.com/george-taschina/confluence-document-parser' },
          { name: 'nest-commander-demo', description: 'NestJS + CommanderJS monorepo combining backend services with ergonomic CLI tools, Docker and ADRs.', href: 'https://github.com/george-taschina/nest-commander-demo' },
          { name: 'homework_evaluation_recipe_agent', description: 'LLM agent evaluation pipeline: scenario design, human labelling and LLM-as-a-Judge alignment.', href: 'https://github.com/george-taschina/homework_evaluation_recipe_agent' },
        ],
        links: [],
      },
    ],
    experienceHeading: "Where I've worked",
    roles: [
      { company: 'TryHackMe', title: 'Senior Software Engineer, AI Enablement', period: '2026 – now' },
      // Source: LinkedIn employment description (offline sales workflow +20% conversion)
      { company: 'Fleequid', title: 'Senior Software Engineer', period: '2025 – 2026', detail: 'B2B vehicle marketplace: built an offline-to-online sales workflow with a +20% conversion lift.' },
      { company: 'Facile.it', title: 'Full Stack Engineer (fp-ts)', period: '2024 – 2025', detail: 'Broker platform built with functional TypeScript (fp-ts), NestJS and React.' },
      { company: 'Wezard', title: 'Backend Engineer & Cloud', period: '2023 – 2024' },
      { company: 'Rivelo', title: 'Technology Manager', period: '2022 – 2023', detail: 'Zero-downtime migration to GCP and Kubernetes.' },
      { company: 'Nextar, IdeaEncode, B4web', title: 'Full-stack and mobile engineer', period: '2019 – 2023' },
    ],
    linkedinLinkLabel: 'Full history on LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/george-taschina/',
  },
  offDuty: {
    heading: 'Off the clock',
    items: [
      {
        id: 'table',
        title: 'The D&D table',
        body: 'When I am not writing code, I often DM Dungeons & Dragons. I also built myself a fully local DM copilot that runs on my own GPU at home: qwen3 via Ollama for chat, FLUX for painting NPC and item art, and an Obsidian vault that remembers our campaign between sessions. None of our campaign notes leave the house.',
      },
      {
        id: 'food',
        title: 'Good food, no pose',
        body: "I care a lot about good food and very little about fuss — mussels, schnitzel, dinners that run three hours. Having a chef as a co-founder also gives me an excellent excuse to talk about food when I should be talking about infrastructure.",
        link: { label: 'Follow on Instagram (@georgee_littlepocket)', href: 'https://www.instagram.com/georgee_littlepocket', external: true, rel: 'noopener me' },
      },
      {
        id: 'cat',
        title: 'MerdGatto',
        body: "My cat. My Instagram bio says I'm his owner — anyone who has a cat knows who owns whom.",
      },
      {
        id: 'wow',
        title: 'World of Warcraft',
        body: 'I also play World of Warcraft as a Shadow Priest — keeping DoTs up and not capping Insanity is good housekeeping.',
      },
    ],
  },
  principles: {
    heading: 'How I work',
    items: [
      {
        title: 'Measure first, then claim it works.',
        body: 'An agent without tests is an opinion. I use golden datasets, LLM-as-a-judge and OpenTelemetry/Logfire traces, and I publish the failures too.',
      },
      {
        title: 'A cited answer beats a confident one.',
        body: 'A model that points to the passage it used can be checked. One that improvises in a confident tone cannot, which is why my systems are allowed to say "I don\'t know".',
      },
      {
        title: "If you don't need AI, I'll tell you.",
        body: 'I have written backend and cloud infrastructure since 2019, long before this wave. If your problem needs a SQL query or a plain script, that is where we start.',
      },
    ],
  },
  contact: {
    heading: 'Say hello.',
    doorATitle: 'Got an AI project in mind?',
    doorABody: "Twenty minutes on one concrete problem. If you don't need an agent built, I'll tell you straight.",
    doorACta: 'Email me',
    doorAMailto: 'mailto:g.taschina@georgetaschina.com?subject=AI%20project',
    doorBTitle: 'Or just say hi',
    socialLinks: [
      { label: 'Instagram: @georgee_littlepocket', href: 'https://www.instagram.com/georgee_littlepocket', external: true, rel: 'noopener me' },
      { label: 'GitHub: george-taschina', href: 'https://github.com/george-taschina', external: true, rel: 'noopener me' },
      { label: 'LinkedIn: George Taschina', href: 'https://www.linkedin.com/in/george-taschina/', external: true, rel: 'noopener me' },
      { label: 'g.taschina@georgetaschina.com', href: 'mailto:g.taschina@georgetaschina.com', external: false },
    ],
    locationLine: 'Castellazzo Bormida (AL), Italia',
  },
  footer: {
    copyright: '© 2026 George Cosmin Taschina',
    xLink: { label: 'X: @george_taschina', href: 'https://x.com/george_taschina', external: true, rel: 'noopener me' },
    localeSwitchLabel: 'Leggi in italiano (Italian version)',
  },
}
