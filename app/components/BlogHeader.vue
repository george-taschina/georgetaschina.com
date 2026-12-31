<script setup lang="ts">
import type { Locale, SiteContent } from '../lib/content.types'
import { getAlternatePath, getLocalePath } from '../lib/seo'

const props = defineProps<{ lang: Locale; nav: SiteContent['nav']; eyebrow: string; onArticle?: boolean }>()
const altLang = props.lang === 'it' ? 'en' : 'it'
const altHref = props.onArticle
  ? (props.lang === 'it' ? '/en/blog/abracadabra-ai-and-the-human-desire-to-play-god' : '/blog/abracadabra-ai-and-the-human-desire-to-play-god')
  : (props.lang === 'it' ? '/en/blog' : '/blog')
</script>

<template>
  <header class="site-header">
    <a href="#main" class="skip-link">{{ lang === 'it' ? 'Salta al contenuto' : 'Skip to content' }}</a>
    <div class="site-wrap header-inner">
      <a :href="getLocalePath(lang)" class="wordmark">George Taschina</a>
      <div class="header-right">
        <nav class="header-nav" :aria-label="lang === 'it' ? 'Navigazione principale' : 'Main navigation'">
          <a class="nav-link" :href="getLocalePath(lang)">{{ lang === 'it' ? 'Home' : 'Home' }}</a>
          <a class="nav-link nav-link-current" :href="lang === 'it' ? '/blog' : '/en/blog'">{{ eyebrow }}</a>
        </nav>
        <a class="locale-link" :href="altHref" :hreflang="altLang" :lang="altLang">{{ lang === 'it' ? 'EN' : 'IT' }}</a>
        <a class="email-link link-plain" href="mailto:g.taschina@georgetaschina.com">{{ nav.emailCta }}</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header { background: var(--paper); border-bottom: 1px solid rgba(23, 35, 61, 0.12); }
.header-inner { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px 24px; padding-block:16px; }
.wordmark { font-family:var(--font-display); font-weight:700; font-size:22px; color:var(--ink); text-decoration:none; min-height:44px; display:inline-flex; align-items:center; }
.wordmark:hover { color:var(--red); }
.header-right { display:flex; flex-wrap:wrap; align-items:center; gap:8px 22px; }
.header-nav { display:flex; align-items:center; gap:4px 20px; }
.nav-link { display:inline-flex; align-items:center; min-height:44px; color:var(--ink); font-size:15px; font-weight:500; text-decoration:none; }
.nav-link:hover, .nav-link-current { color:var(--red); text-decoration:underline; text-underline-offset:4px; }
.locale-link { display:inline-flex; align-items:center; justify-content:center; min-width:44px; min-height:44px; padding:6px 10px; border:1px solid rgba(23,35,61,.3); border-radius:2px; color:var(--ink); font-size:14px; font-weight:600; text-decoration:none; }
.locale-link:hover { border-color:var(--red); color:var(--red); }
.email-link { font-size:15px; font-weight:500; }
@media (max-width:767px) { .header-inner { flex-direction:column; align-items:flex-start; gap:4px; padding-block:10px 14px; } .header-right { width:100%; justify-content:space-between; gap:4px 12px; } .header-nav { gap:2px 14px; } .nav-link { font-size:14px; } }
</style>
