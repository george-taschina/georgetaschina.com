import type { SiteContent } from './content.types'

export const content: SiteContent = {
  metaTitle: 'George Cosmin Taschina — Ingegnere software e AI',
  metaDescription: 'Ingegnere software a TryHackMe e co-fondatore di ChefHub.it. Agenti AI che citano le fonti, backend dal 2019 e un tavolo di D&D.',
  nav: {
    work: 'Progetti',
    offDuty: 'Fuori dal lavoro',
    contact: 'Contatti',
    emailCta: 'Scrivimi',
    switchLabel: 'EN',
  },
  hero: {
    kicker: 'Ciao, sono George.',
    title: 'Costruisco agenti AI che sanno quando fermarsi.',
    lead: "Lavoro a TryHackMe sull'AI per chi sviluppa e ho co-fondato ChefHub.it con un vero chef. Scrivo backend dal 2019. A D&D ci gioco per divertirmi: l'agente che legge i manuali me lo sono costruito per non passare i combattimenti a sfogliare PDF.",
    primaryCta: 'Scrivimi',
    secondaryCta: 'Prova il mio agente D&D',
    photoAlt: 'George Taschina sorridente con giacca gessata blu, perle al collo e un bicchiere di plastica in mano',
    photoCaption: 'Pinstripes, perle e bicchiere di plastica.',
    igLinkLabel: 'Instagram: @georgee_littlepocket',
    igUrl: 'https://www.instagram.com/georgee_littlepocket',
  },
  dnd: {
    heading: "L'agente che ho costruito per il mio tavolo",
    intro: "Agente PydanticAI con 4 strumenti (search_rules, read_passage, list_sources, save_note) su 10 manuali di D&D 5E: più di 5.000 pagine. Lo uso perché a tavola non c'è tempo di sfogliare i PDF, e un modello senza fonti a volte inventa regole o le confonde con altre edizioni.",
    recordedNotice: 'Risposte registrate dalla suite di test reale e rieseguite qui, non generate in diretta. Il modello risponde in inglese.',
    scoreLine: "Sull'ultima suite completa: 41 casi su 50 valutati good dal giudice LLM, 9 sbagliati. Tutti pubblici nel repository.",
    presetLabels: {
      hurry: 'Come lo chiede uno con fretta',
      trap: 'Il tranello della regola inventata',
      offtopic: 'Fuori tema: sa dire di no',
    },
    questionLabel: 'Domanda',
    toolsLabel: 'Strumenti chiamati',
    noToolsText: 'Nessuno strumento chiamato: non è una domanda da D&D e non deve cercare nei manuali.',
    answerLabel: 'Risposta registrata del modello',
    judgePrefix: 'LLM-as-a-Judge',
    githubRowLinkLabel: 'Vedi la riga nei risultati su GitHub',
    liveAppLabel: 'Prova la versione live (Cloud Run)',
    sourceLabel: 'Codice sorgente su GitHub',
    allResultsLabel: 'Tutti i 50 risultati',
  },
  work: {
    heading: 'Cose che ho costruito',
    openSourceHeading: 'Anche open source',
    stories: [
      {
        // Source: https://chefhub.it/chi-siamo and https://github.com/george-taschina
        id: 'chefhub',
        title: 'ChefHub.it',
        role: 'Co-fondatore & CTO',
        paragraphs: [
          "ChefHub nasce con Alberto Calissano, uno chef con 15 anni di cucina alle spalle, e con un'idea semplice: farti arrivare uno chef a casa senza pagare commissioni nascoste.",
          "La parte tecnica l'ho costruita io da solo, lavorando con strumenti di AI fin dalla prima riga: mappa per cercare chef in più di 100 città italiane, pagamenti protetti con Stripe, traduzione italiano-inglese in chat. La piattaforma ha aperto il 10 novembre 2025.",
        ],
        bullets: [
          '0% di commissioni se prenoti direttamente lo chef (10% col Servizio Concierge).',
          'Chef verificati con prezzi, cucine e recensioni visibili sul profilo.',
          'TypeScript, NestJS, Nuxt, PostgreSQL, deploy su Google Cloud Run.',
        ],
        image: {
          src: '/images/chefhub-live.webp',
          alt: 'La ricerca degli chef privati su chefhub.it con mappa delle città italiane e profili degli chef',
          width: 1280,
          height: 800,
        },
        links: [
          { label: 'Vai a chefhub.it', href: 'https://chefhub.it/', external: true, rel: 'noopener' },
          { label: 'La storia di ChefHub', href: 'https://chefhub.it/chi-siamo', external: true, rel: 'noopener' },
        ],
      },
      {
        // Source: https://github.com/george-taschina README
        id: 'tryhackme',
        title: 'TryHackMe — AI per chi sviluppa',
        role: 'Senior Software Engineer, AI Enablement',
        paragraphs: [
          "In TryHackMe lavoro sui sistemi AI che aiutano i team a scrivere software: «fabbriche» di codice interne, server MCP per collegare gli strumenti che già usiamo, e agenti che aiutano a scrivere, revisionare e testare il codice.",
          "Una buona parte del mio lavoro è anche capire se queste cose funzionano davvero: esperimenti di prodotto e metriche di conversione lette sugli stessi dati che usa il team prodotto.",
        ],
        bullets: [
          'Software factory interne e integrazioni Model Context Protocol.',
          'Agenti per generazione codice, review e test con confini ben definiti.',
          'Esperimenti di prodotto e misurazione sul comportamento reale degli utenti.',
        ],
        repos: [
          { name: 'confluence-document-parser', description: 'Pipeline event-driven che trasforma pagine Confluence in ADR con Claude, Kafka e Kubernetes.', href: 'https://github.com/george-taschina/confluence-document-parser' },
          { name: 'nest-commander-demo', description: 'Monorepo NestJS + CommanderJS per costruire servizi backend insieme a CLI comode da usare, con Docker e ADR.', href: 'https://github.com/george-taschina/nest-commander-demo' },
          { name: 'homework_evaluation_recipe_agent', description: 'Pipeline di valutazione per agenti LLM: scenari, etichette umane e allineamento di un giudice LLM-as-a-Judge.', href: 'https://github.com/george-taschina/homework_evaluation_recipe_agent' },
        ],
        links: [],
      },
    ],
    experienceHeading: 'Dove ho lavorato',
    roles: [
      { company: 'TryHackMe', title: 'Senior Software Engineer, AI Enablement', period: '2026 – oggi' },
      // Source: LinkedIn employment description (offline sales workflow +20% conversion)
      { company: 'Fleequid', title: 'Senior Software Engineer', period: '2025 – 2026', detail: 'Marketplace B2B di veicoli: nuovo flusso di vendita offline-online con +20% di conversione.' },
      { company: 'Facile.it', title: 'Full Stack Engineer (fp-ts)', period: '2024 – 2025', detail: 'Piattaforma per broker assicurativi e finanziari con TypeScript funzionale, NestJS e React.' },
      { company: 'Wezard', title: 'Backend Engineer & Cloud', period: '2023 – 2024' },
      { company: 'Rivelo', title: 'Technology Manager', period: '2022 – 2023', detail: 'Migrazione zero-downtime su GCP e Kubernetes.' },
      { company: 'Nextar, IdeaEncode, B4web', title: 'Sviluppatore full-stack e mobile', period: '2019 – 2023' },
    ],
    linkedinLinkLabel: 'Percorso completo su LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/george-taschina/',
  },
  offDuty: {
    heading: 'Fuori dal lavoro',
    items: [
      {
        id: 'table',
        title: 'Il tavolo',
        body: "Quando non scrivo codice, spesso faccio il Dungeon Master a D&D. Mi sono costruito anche un copilota tutto locale che gira sulla mia GPU a casa: usa qwen3 tramite Ollama per la chat, FLUX per disegnare ritratti di NPC e oggetti, e tiene la memoria della campagna in un vault Obsidian. Nessun appunto della campagna finisce in cloud.",
      },
      {
        id: 'food',
        title: 'Cose buone, zero pose',
        body: "Mi piace mangiare bene e senza cerimonie: dalle cozze allo schnitzel, passando per le cene che durano tre ore. Con uno chef in società ho pure la scusa perfetta per parlare di cucina anche quando dovrei parlare di infrastrutture.",
        link: { label: 'Seguimi su Instagram (@georgee_littlepocket)', href: 'https://www.instagram.com/georgee_littlepocket', external: true, rel: 'noopener me' },
      },
      {
        id: 'cat',
        title: 'MerdGatto',
        body: 'Il mio gatto. Su Instagram mi definisco «owner di Prof il MerdGatto», ma chi ha un gatto sa benissimo chi possiede chi.',
      },
      {
        id: 'wow',
        title: 'World of Warcraft',
        body: 'Gioco anche a World of Warcraft, Shadow Priest: tenere i DoT attivi e non sprecare Insanity è pura igiene mentale.',
      },
    ],
  },
  principles: {
    heading: 'Come lavoro',
    items: [
      {
        title: 'Prima misuro, poi dico che funziona.',
        body: "Un agente senza test è un'opinione. Uso golden set, giudici LLM-as-a-judge e tracing con OpenTelemetry e Logfire, e pubblico anche i casi che sbagliano.",
      },
      {
        title: 'Una risposta con fonte vale più di una sicura di sé.',
        body: "Un modello che cita il passaggio da cui ha preso la risposta si può controllare. Uno che improvvisa con tono sicuro no, per questo i miei sistemi possono dire «non lo so».",
      },
      {
        title: 'Se non ti serve l’AI, te lo dico.',
        body: "Scrivo backend e infrastrutture cloud dal 2019, ben prima di questa ondata. Se per il tuo problema basta una query SQL o un semplice script, partiamo da lì.",
      },
    ],
  },
  contact: {
    heading: 'Diciamo ciao.',
    doorATitle: 'Hai un progetto AI in testa?',
    doorABody: 'Venti minuti per capire un problema concreto. Se non serve costruire un agente, te lo dico subito.',
    doorACta: 'Scrivimi una mail',
    doorAMailto: 'mailto:g.taschina@georgetaschina.com?subject=Progetto%20AI',
    doorBTitle: 'O passa a salutare',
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
    localeSwitchLabel: 'Leggi in inglese (English version)',
  },
}
