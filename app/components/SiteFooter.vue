<script setup lang="ts">
import type { SiteContent, Locale, LinkItem } from '../lib/content.types'
import { getAlternatePath } from '../lib/seo'

const props = defineProps<{
  content: SiteContent
  lang: Locale
}>()

const altHref = getAlternatePath(props.lang)
const altLang = props.lang === 'it' ? 'en' : 'it'

function externalAttrs(link: LinkItem) {
  return link.external ? { target: '_blank', rel: link.rel || 'noopener me' } : {}
}
</script>

<template>
  <footer id="contact" class="dark-close">
    <div class="site-wrap footer-inner">
      <h2 class="section-title">{{ content.contact.heading }}</h2>

      <div class="doors-grid grid md:grid-cols-12 gap-10 md:gap-0">
        <div class="door-a md:col-span-6">
          <h3 class="door-title">{{ content.contact.doorATitle }}</h3>
          <p class="prose-measure door-body">{{ content.contact.doorABody }}</p>
          <a class="btn-primary door-cta" :href="content.contact.doorAMailto">{{ content.contact.doorACta }}</a>
        </div>

        <div class="door-b md:col-span-6">
          <h3 class="door-title">{{ content.contact.doorBTitle }}</h3>
          <ul class="social-list">
            <li v-for="link in content.contact.socialLinks" :key="link.href">
              <a :href="link.href" v-bind="externalAttrs(link)" class="link-plain">{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom flex flex-wrap items-center justify-between gap-4">
        <p class="legal-line flex flex-wrap gap-x-3"><span>{{ content.footer.copyright }}</span><span>{{ content.contact.locationLine }}</span></p>
        <div class="flex flex-wrap items-center gap-6">
          <a
            :href="content.footer.xLink.href"
            v-bind="externalAttrs(content.footer.xLink)"
            class="link-plain bottom-link"
          >{{ content.footer.xLink.label }}</a>
          <a
            :href="altHref"
            :lang="altLang"
            :hreflang="altLang"
            class="link-plain bottom-link"
          >{{ content.footer.localeSwitchLabel }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-inner {
  padding-block: 88px 40px;
}

.doors-grid {
  margin-top: 12px;
}

.door-a, .door-b {
  border-top: 1px solid rgba(251, 250, 246, 0.24);
  padding-top: 28px;
  min-width: 0;
}

@media (min-width: 768px) {
  .door-a {
    padding-right: 40px;
  }

  .door-b {
    border-left: 1px solid rgba(251, 250, 246, 0.24);
    padding-left: 40px;
  }
}

.door-title {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 1.3rem;
  margin: 0 0 14px;
}

.door-body {
  font-size: 16px;
  margin: 0 0 24px;
}

.door-cta {
  margin-top: 4px;
}

.social-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 4px;
}

.footer-bottom {
  margin-top: 64px;
  padding-top: 24px;
  border-top: 1px solid rgba(251, 250, 246, 0.24);
}

.legal-line {
  margin: 0;
  font-size: 14px;
  color: var(--paper);
}

.bottom-link {
  font-size: 14px;
  min-height: 44px;
}
</style>
