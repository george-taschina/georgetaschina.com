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

  css: [
    '@fontsource-variable/bodoni-moda/opsz.css',
    '@fontsource-variable/archivo/wght.css',
    '~/assets/css/main.css',
  ],

  app: {
    head: {
      htmlAttrs: {
        lang: 'it',
      },
      title: 'George Cosmin Taschina — Ingegnere software e AI',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'author', content: 'George Cosmin Taschina' },
        { name: 'theme-color', content: '#FBFAF6' },
        { property: 'og:site_name', content: 'George Taschina' },
      ],
    },
  },
})
