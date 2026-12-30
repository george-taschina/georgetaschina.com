<script setup lang="ts">
import type { SiteContent, Locale } from '../lib/content.types'
import { getLocalePath, getAlternatePath } from '../lib/seo'

const props = defineProps<{
  nav: SiteContent['nav']
  lang: Locale
}>()

const homeHref = getLocalePath(props.lang)
const altHref = getAlternatePath(props.lang)
const altLang = props.lang === 'it' ? 'en' : 'it'
const skipLabel = props.lang === 'it' ? 'Salta al contenuto' : 'Skip to content'
</script>

<template>
  <header class="site-header">
    <a href="#main" class="skip-link">{{ skipLabel }}</a>
    <div class="site-wrap header-inner">
      <a :href="homeHref" class="wordmark">George Taschina</a>
      <div class="header-right">
        <nav class="header-nav" :aria-label="lang === 'it' ? 'Navigazione principale' : 'Main navigation'">
          <a class="nav-link" href="#work">{{ nav.work }}</a>
          <a class="nav-link" href="#off-duty">{{ nav.offDuty }}</a>
          <a class="nav-link" :href="lang === 'it' ? '/blog' : '/en/blog'">{{ nav.blog }}</a>
          <a class="nav-link" href="#contact">{{ nav.contact }}</a>
        </nav>
        <a
          class="locale-link"
          :href="altHref"
          :hreflang="altLang"
          :lang="altLang"
          data-test="locale-switch"
        >{{ nav.switchLabel }}</a>
        <a class="email-link link-plain" href="mailto:g.taschina@georgetaschina.com">{{ nav.emailCta }}</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  background-color: var(--paper);
  border-bottom: 1px solid rgba(23, 35, 61, 0.12);
}

.header-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  padding-block: 16px;
}

.wordmark {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  letter-spacing: -0.01em;
  color: var(--ink);
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

.wordmark:hover {
  color: var(--red);
}

.header-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 22px;
}

.header-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 20px;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--ink);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
}

.nav-link:hover {
  color: var(--red);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.locale-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 6px 10px;
  border: 1px solid rgba(23, 35, 61, 0.3);
  border-radius: 2px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.locale-link:hover {
  border-color: var(--red);
  color: var(--red);
}

.email-link {
  font-size: 15px;
  font-weight: 500;
}

@media (max-width: 767px) {
  .header-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding-block: 10px 14px;
  }

  .header-right {
    width: 100%;
    justify-content: space-between;
    gap: 4px 12px;
  }

  .header-nav {
    gap: 2px 14px;
  }

  .nav-link {
    font-size: 14px;
  }
}
</style>
