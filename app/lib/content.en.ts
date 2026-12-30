import type { SiteContent } from './content.types'

export const content: SiteContent = {
  metaTitle: 'George Cosmin Taschina — Software & AI Engineer',
  metaDescription: 'I’m George, a software engineer since 2019. I work at TryHackMe and co-founded ChefHub.it.',
  nav: {
    work: 'Work',
    offDuty: 'Off the clock',
    contact: 'Contact',
    blog: 'Writing',
    emailCta: 'Email me',
    switchLabel: 'IT',
  },
  hero: {
    kicker: "Hi, I'm George.",
    title: 'Software engineer since 2019.',
    lead: 'I work on AI tools for developers at TryHackMe. I also co-founded ChefHub.it with Alberto Calissano, a chef and my business partner.',
    primaryCta: 'Email me',
    secondaryCta: 'See my work',
    photoAlt: 'George Taschina smiling in a navy pinstripe blazer and pearl necklace, holding a plastic cup',
  },
  dnd: {
    heading: 'A helper for D&D games',
    intro: 'I built an assistant that searches 10 D&D 5e books and points to the passages it used. It helps check a rule without stopping the game to search through PDFs.',
    recordedNotice: 'These answers were recorded during tests and are replayed here, not generated live.',
    scoreLine: 'In the latest full test, the LLM judge rated 41 of 50 answers good; 9 were wrong. The results are public on GitHub.',
    presetLabels: {
      hurry: 'A quick question',
      trap: 'A made-up rule',
      offtopic: 'A question outside its scope',
    },
    questionLabel: 'Question',
    toolsLabel: 'Searches made',
    noToolsText: 'No rulebook search: this question is not about D&D.',
    answerLabel: 'Recorded answer',
    judgePrefix: 'Automated rating',
    githubRowLinkLabel: 'See the result on GitHub',
    liveAppLabel: 'Open the assistant',
    sourceLabel: 'View the code on GitHub',
    allResultsLabel: 'View all 50 results',
  },
  work: {
    heading: 'Projects',
    openSourceHeading: 'Open-source projects',
    stories: [
      {
        // Source: https://chefhub.it/chi-siamo and https://github.com/george-taschina
        id: 'chefhub',
        title: 'ChefHub.it',
        role: 'Co-founder & CTO',
        paragraphs: [
          'I co-founded ChefHub with Alberto Calissano, a chef with 15 years of experience. The idea is to connect people looking for a private chef with professionals in their area.',
          'I built the platform myself: map search across 100+ Italian cities, Stripe payments, and automatic translation between Italian and English in chat. ChefHub went live on 10 November 2025.',
        ],
        bullets: [
          'No commission when booking a chef directly; 10% with the Concierge service.',
          'Profiles show prices, cuisine and reviews.',
          'TypeScript, NestJS, Nuxt and PostgreSQL on Google Cloud Run.',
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
        title: 'TryHackMe — tools for developers',
        role: 'Senior Software Engineer, AI Enablement',
        paragraphs: [
          'At TryHackMe I work on tools that help engineering teams build software: internal services, MCP integrations, and agents for writing, reviewing and testing code.',
          'I also check whether they work by running product experiments and analysing usage data.',
        ],
        bullets: [
          'Internal services and Model Context Protocol integrations.',
          'Agents for writing, reviewing and testing code.',
          'Product experiments and usage analysis.',
        ],
        repos: [
          { name: 'confluence-document-parser', description: 'Event-driven pipeline turning Confluence pages into ADRs with Claude, Kafka and Kubernetes.', href: 'https://github.com/george-taschina/confluence-document-parser' },
          { name: 'nest-commander-demo', description: 'NestJS + CommanderJS monorepo combining backend services with ergonomic CLI tools, Docker and ADRs.', href: 'https://github.com/george-taschina/nest-commander-demo' },
          { name: 'homework_evaluation_recipe_agent', description: 'LLM agent evaluation pipeline: scenario design, human labelling and LLM-as-a-Judge alignment.', href: 'https://github.com/george-taschina/homework_evaluation_recipe_agent' },
        ],
        links: [],
      },
    ],
    experienceHeading: 'Experience',
    roles: [
      { company: 'TryHackMe', title: 'Senior Software Engineer, AI Enablement', period: '2026 – now' },
      // Source: LinkedIn employment description (offline sales workflow +20% conversion)
      { company: 'Fleequid', title: 'Senior Software Engineer', period: '2025 – 2026', detail: 'Built an online and offline sales workflow that lifted conversion by +20%.' },
      { company: 'Facile.it', title: 'Full Stack Engineer (fp-ts)', period: '2024 – 2025', detail: 'Software for insurance and finance brokers, built with TypeScript, NestJS and React.' },
      { company: 'Wezard', title: 'Backend Engineer & Cloud', period: '2023 – 2024' },
      { company: 'Rivelo', title: 'Technology Manager', period: '2022 – 2023', detail: 'Migrated to GCP and Kubernetes with no service interruption.' },
      { company: 'Nextar, IdeaEncode, B4web', title: 'Software and mobile developer', period: '2019 – 2023' },
    ],
    linkedinLinkLabel: 'Full history on LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/george-taschina/',
  },
  offDuty: {
    heading: 'Off the clock',
    items: [
      {
        id: 'table',
        title: 'D&D',
        body: 'I play D&D and often take the Dungeon Master role. I also built a local assistant for our sessions that runs on my computer.',
      },
      {
        id: 'food',
        title: 'Around the table',
        body: 'I like good food and taking my time over dinner. Alberto, my ChefHub co-founder, is a chef, so food comes up naturally.',
      },
      {
        id: 'cat',
        title: 'Prof',
        body: 'This is Prof. He is technically my cat, though he might tell the story differently.',
      },
      {
        id: 'wow',
        title: 'World of Warcraft',
        body: 'I play a Shadow Priest in World of Warcraft. Between DoTs and Insanity, there is always something to keep an eye on.',
      },
    ],
  },
  principles: {
    heading: 'How I work',
    items: [
      {
        title: 'I measure the results',
        body: 'I evaluate agents with test scenarios, LLM evaluations and traces from OpenTelemetry and Logfire. I publish the cases where they fail too.',
      },
      {
        title: 'Answers with sources',
        body: 'When a model points to the passage behind its answer, it is easier to check. I build systems that can also admit when they do not have an answer.',
      },
      {
        title: 'Start with the problem',
        body: 'I have worked on backend systems and cloud infrastructure since 2019. If a SQL query or a script solves the problem, there is no need to add an AI agent.',
      },
    ],
  },
  contact: {
    heading: "Let's talk.",
    doorATitle: 'Have a project to build?',
    doorABody: "Email me and we can start with the problem, then work out what solution fits — with or without AI.",
    doorACta: 'Email me',
    doorAMailto: 'mailto:g.taschina@georgetaschina.com?subject=Project',
    doorBTitle: 'Find me here too',
    socialLinks: [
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
