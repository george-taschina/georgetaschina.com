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

  css: ['@/assets/css/main.css', '@/assets/css/site.css'],

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'George Taschina: AI agents and RAG systems for product teams',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'author', content: 'George Taschina' },
        { property: 'og:site_name', content: 'George Taschina' },
        { property: 'og:url', content: 'https://georgetaschina.com/' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      ],
    },
  },
})
