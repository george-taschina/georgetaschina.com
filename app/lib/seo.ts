import type { Locale } from './content.types'

export const SITE_ORIGIN = 'https://georgetaschina.com'

export function getLocalePath(lang: Locale): string {
  return lang === 'it' ? '/' : '/en'
}

export function getAlternatePath(lang: Locale): string {
  return lang === 'it' ? '/en' : '/'
}

export function buildPersonJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'George Cosmin Taschina',
    alternateName: 'George Taschina',
    url: SITE_ORIGIN,
    email: 'mailto:g.taschina@georgetaschina.com',
    jobTitle: 'Senior Software Engineer, AI Enablement',
    worksFor: { '@type': 'Organization', name: 'TryHackMe' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Castellazzo Bormida',
      addressRegion: 'Alessandria',
      addressCountry: 'IT',
    },
    knowsLanguage: ['it', 'en'],
    sameAs: [
      'https://github.com/george-taschina',
      'https://www.linkedin.com/in/george-taschina/',
      'https://www.instagram.com/georgee_littlepocket',
      'https://x.com/george_taschina',
      'https://chefhub.it',
    ],
  }
}

export function buildLocaleHead(lang: Locale): { htmlAttrs: { lang: Locale }; link: Array<Record<string, string>> } {
  return {
    htmlAttrs: { lang },
    link: [
      { rel: 'canonical', href: SITE_ORIGIN + getLocalePath(lang) },
      { rel: 'alternate', hreflang: 'it', href: SITE_ORIGIN + '/' },
      { rel: 'alternate', hreflang: 'en', href: SITE_ORIGIN + '/en' },
      { rel: 'alternate', hreflang: 'x-default', href: SITE_ORIGIN + '/' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'icon', href: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }
}
