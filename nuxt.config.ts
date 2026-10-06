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
      title: 'George Taschina | AI Agents & RAG Systems for Your Own Docs',
      htmlAttrs: {
        lang: 'en',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'I build internal AI assistants that answer from your own documents. RAG systems and agentic workflows delivered in fixed-scope 4-week sprints. 8 years of backend engineering with Node.js, TypeScript, Kubernetes and GCP.'
        },
        { name: 'author', content: 'George Taschina' },
        { name: 'keywords', content: 'George Taschina, RAG engineer, AI agent developer, agentic workflows, internal knowledge assistant, LLMOps, Node.js, TypeScript, NestJS, Kubernetes, Cloud Architect' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://georgetaschina.com' },
        { property: 'og:title', content: 'George Taschina | AI Agents & RAG Systems for Your Own Docs' },
        { property: 'og:description', content: 'Internal AI assistants that answer from your own documents, delivered in fixed-scope 4-week sprints.' },
        { property: 'og:image', content: '/main_title.webp' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'George Taschina | AI Agents & RAG Systems for Your Own Docs' },
        { name: 'twitter:description', content: 'Internal AI assistants that answer from your own documents, delivered in fixed-scope 4-week sprints.' },
        { name: 'twitter:image', content: '/main_title.webp' },
      ],
      link: [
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
