import type { SiteContent } from './content.types'

export const content: SiteContent = {
  metaTitle: 'George Cosmin Taschina — Ingegnere software',
  metaDescription: 'Sono George, ingegnere software dal 2019. Lavoro in TryHackMe e ho co-fondato ChefHub.it.',
  nav: {
    work: 'Progetti',
    offDuty: 'Fuori dal lavoro',
    contact: 'Contatti',
    blog: 'Scritti',
    emailCta: 'Scrivimi',
    switchLabel: 'EN',
  },
  hero: {
    kicker: 'Ciao, sono George.',
    title: 'Ingegnere software dal 2019.',
    lead: 'Oggi lavoro in TryHackMe su strumenti AI per sviluppatori. Ho anche co-fondato ChefHub.it con Alberto Calissano, chef e socio.',
    primaryCta: 'Scrivimi',
    secondaryCta: 'Vedi i progetti',
    photoAlt: 'George Taschina sorridente con giacca gessata blu, perle al collo e un bicchiere di plastica in mano',
  },
  dnd: {
    heading: 'Un aiuto per le partite di D&D',
    intro: 'Ho preparato un assistente che cerca le regole in 10 manuali di D&D 5e e indica i passaggi usati. L’ho fatto per controllare una regola senza fermare la partita a sfogliare PDF.',
    recordedNotice: 'Qui trovi risposte registrate durante i test: sono riprodotte, non generate al momento.',
    scoreLine: 'Nell’ultimo test completo, il giudice LLM ha valutato buone 41 risposte su 50; 9 erano errate. I risultati sono pubblici su GitHub.',
    presetLabels: {
      hurry: 'Una domanda al volo',
      trap: 'Una regola inventata',
      offtopic: 'Una domanda fuori tema',
    },
    questionLabel: 'Domanda',
    toolsLabel: 'Ricerche effettuate',
    noToolsText: 'Nessuna ricerca nei manuali: questa domanda non riguarda D&D.',
    answerLabel: 'Risposta registrata',
    judgePrefix: 'Valutazione automatica',
    githubRowLinkLabel: 'Vedi il risultato su GitHub',
    liveAppLabel: 'Apri l’assistente',
    sourceLabel: 'Vedi il codice su GitHub',
    allResultsLabel: 'Vedi tutti i 50 risultati',
  },
  work: {
    heading: 'Progetti',
    openSourceHeading: 'Progetti open source',
    stories: [
      {
        // Source: https://chefhub.it/chi-siamo and https://github.com/george-taschina
        id: 'chefhub',
        title: 'ChefHub.it',
        role: 'Co-fondatore & CTO',
        paragraphs: [
          'Ho co-fondato ChefHub con Alberto Calissano, chef con 15 anni di esperienza. L’idea è mettere in contatto chi cerca uno chef a domicilio con i professionisti della zona.',
          'Ho sviluppato da solo la piattaforma: ricerca su mappa in oltre 100 città italiane, pagamenti con Stripe e traduzione automatica delle chat tra italiano e inglese. ChefHub è online dal 10 novembre 2025.',
        ],
        bullets: [
          'Nessuna commissione se prenoti direttamente con lo chef; 10% con il Servizio Concierge.',
          'Profili con prezzi, tipo di cucina e recensioni.',
          'TypeScript, NestJS, Nuxt e PostgreSQL su Google Cloud Run.',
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
        title: 'TryHackMe — strumenti per sviluppatori',
        role: 'Senior Software Engineer, AI Enablement',
        paragraphs: [
          'In TryHackMe lavoro su strumenti che aiutano i team a sviluppare software: servizi interni, integrazioni MCP e agenti per scrivere, rivedere e testare codice.',
          'Mi occupo anche di verificare che funzionino: seguo esperimenti di prodotto e analizzo i dati di utilizzo.',
        ],
        bullets: [
          'Servizi interni e integrazioni Model Context Protocol.',
          'Agenti per scrivere, rivedere e testare codice.',
          'Esperimenti e analisi dei dati di utilizzo.',
        ],
        repos: [
          { name: 'confluence-document-parser', description: 'Pipeline event-driven che trasforma pagine Confluence in ADR con Claude, Kafka e Kubernetes.', href: 'https://github.com/george-taschina/confluence-document-parser' },
          { name: 'nest-commander-demo', description: 'Monorepo NestJS + CommanderJS per costruire servizi backend insieme a CLI comode da usare, con Docker e ADR.', href: 'https://github.com/george-taschina/nest-commander-demo' },
          { name: 'homework_evaluation_recipe_agent', description: 'Pipeline di valutazione per agenti LLM: scenari, etichette umane e allineamento di un giudice LLM-as-a-Judge.', href: 'https://github.com/george-taschina/homework_evaluation_recipe_agent' },
        ],
        links: [],
      },
    ],
    experienceHeading: 'Esperienze',
    roles: [
      { company: 'TryHackMe', title: 'Senior Software Engineer, AI Enablement', period: '2026 – oggi' },
      // Source: LinkedIn employment description (offline sales workflow +20% conversion)
      { company: 'Fleequid', title: 'Senior Software Engineer', period: '2025 – 2026', detail: 'Nuovo flusso di vendita online e offline: +20% di conversioni.' },
      { company: 'Facile.it', title: 'Full Stack Engineer (fp-ts)', period: '2024 – 2025', detail: 'Software per broker assicurativi e finanziari, sviluppato con TypeScript, NestJS e React.' },
      { company: 'Wezard', title: 'Backend Engineer & Cloud', period: '2023 – 2024' },
      { company: 'Rivelo', title: 'Technology Manager', period: '2022 – 2023', detail: 'Migrazione a GCP e Kubernetes senza interruzioni del servizio.' },
      { company: 'Nextar, IdeaEncode, B4web', title: 'Sviluppatore software e mobile', period: '2019 – 2023' },
    ],
    linkedinLinkLabel: 'Percorso completo su LinkedIn',
    linkedinUrl: 'https://www.linkedin.com/in/george-taschina/',
  },
  offDuty: {
    heading: 'Fuori dal lavoro',
    items: [
      {
        id: 'table',
        title: 'D&D',
        body: 'Gioco a D&D e spesso faccio da Dungeon Master. Per le sessioni mi sono costruito anche un assistente locale, che gira sul mio PC.',
      },
      {
        id: 'food',
        title: 'A tavola',
        body: 'Mi piacciono le cene lunghe e il buon cibo. Con Alberto, socio di ChefHub e chef, di cucina finiamo per parlare spesso.',
      },
      {
        id: 'cat',
        title: 'Prof',
        body: 'Lui è Prof. È il gatto di casa, anche se probabilmente lui la metterebbe diversamente.',
      },
      {
        id: 'wow',
        title: 'World of Warcraft',
        body: 'Su World of Warcraft gioco Shadow Priest. Tra DoT e Insanity c’è sempre qualcosa da tenere d’occhio.',
      },
    ],
  },
  principles: {
    heading: 'Come lavoro',
    items: [
      {
        title: 'Misuro i risultati',
        body: 'Per valutare gli agenti uso scenari di test, valutazioni con LLM e tracciamento tramite OpenTelemetry e Logfire. Pubblico anche i casi in cui sbagliano.',
      },
      {
        title: 'Fonti verificabili',
        body: 'Quando un modello cita il passaggio da cui ha ricavato una risposta, è più facile controllarla. Per questo progetto sistemi che possono anche ammettere di non avere una risposta.',
      },
      {
        title: 'Prima il problema, poi la tecnologia',
        body: 'Lavoro su backend e infrastruttura cloud dal 2019. Se per risolvere un problema basta una query SQL o uno script, non serve aggiungere un agente AI.',
      },
    ],
  },
  contact: {
    heading: 'Parliamone.',
    doorATitle: 'Hai un progetto da sviluppare?',
    doorABody: 'Scrivimi: partiamo dal problema e capiamo insieme qual è la soluzione più adatta, con o senza AI.',
    doorACta: 'Scrivimi una mail',
    doorAMailto: 'mailto:g.taschina@georgetaschina.com?subject=Progetto',
    doorBTitle: 'Mi trovi anche qui',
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
    localeSwitchLabel: 'Leggi in inglese (English version)',
  },
}
