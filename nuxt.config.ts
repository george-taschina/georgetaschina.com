export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  future: {
    compatibilityVersion: 4,
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@vueuse/nuxt',
  ],

  css: ['@/assets/css/main.css'],

  app: {
    head: {
      title: 'George Cosmin Taschina — Senior AI & Software Engineer | Production AI Agents, RAG & MCP',
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'George Cosmin Taschina — Senior AI & Software Engineer (8 Years Experience). Senior Software Engineer (AI Enablement & Growth) at TryHackMe. Architecting production AI agents, hybrid RAG pipelines, MCP toolchains, and high-conversion distributed systems. Fixed-scope 4-week AI sprints & B2B technical advisory (Piedmont, Italy & Remote EU/UK/US).'
        },
        { name: 'author', content: 'George Cosmin Taschina' },
        { name: 'keywords', content: 'George Cosmin Taschina, George Taschina, Senior AI Engineer, Production RAG, Model Context Protocol, MCP Architecture, AI Agents, TryHackMe, Conversion Engineering, AI Enablement, TypeScript, NestJS, Python, PydanticAI, Kubernetes, GCP, B2B AI Consultant Italy, Voucher Digitalizzazione PMI Piemonte' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://georgetaschina.com' },
        { property: 'og:title', content: 'George Cosmin Taschina — Senior AI & Software Engineer | Production AI Agents, RAG & MCP' },
        { property: 'og:description', content: 'Senior Software Engineer (AI Enablement & Growth) at TryHackMe. 8 years building distributed systems, autonomous MCP/LLM agents, evaluated RAG architectures, and B2B conversion engines.' },
        { property: 'og:image', content: 'https://georgetaschina.com/main_title.webp' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'George Cosmin Taschina — Senior AI & Software Engineer | Production AI Agents, RAG & MCP' },
        { name: 'twitter:description', content: 'Senior Software Engineer (AI Enablement & Growth) at TryHackMe. Production AI agents, hybrid RAG systems, MCP toolchains, and fixed-scope 4-week engineering sprints.' },
        { name: 'twitter:image', content: 'https://georgetaschina.com/main_title.webp' },
      ],
      link: [
        { rel: 'canonical', href: 'https://georgetaschina.com/' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap' },
      ],
    },
  },
})
