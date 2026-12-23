<script setup lang="ts">
import type { Locale } from '../lib/content.types'
import { content as contentIt } from '../lib/content.it'
import { content as contentEn } from '../lib/content.en'
import {
  SITE_ORIGIN,
  buildPersonJsonLd,
  buildLocaleHead,
} from '../lib/seo'

const props = defineProps<{
  lang: Locale
}>()

const c = props.lang === 'it' ? contentIt : contentEn
const head = buildLocaleHead(props.lang)

useSeoMeta({
  title: c.metaTitle,
  description: c.metaDescription,
  ogTitle: c.metaTitle,
  ogDescription: c.metaDescription,
  ogImage: `${SITE_ORIGIN}/share.jpg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogType: 'website',
  ogLocale: props.lang === 'it' ? 'it_IT' : 'en_US',
  twitterCard: 'summary_large_image',
})

useHead({
  htmlAttrs: head.htmlAttrs,
  link: head.link,
  meta: [{ name: 'theme-color', content: '#FBFAF6' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(buildPersonJsonLd()),
    },
  ],
})
</script>

<template>
  <div class="site-root">
    <SiteHeader :nav="c.nav" :lang="lang" />
    <main id="main" class="page-main">
      <HeroSection :hero="c.hero" />
      <WorkStories :work="c.work" />
      <OffDuty :heading="c.offDuty.heading" :items="c.offDuty.items" />
      <Principles :heading="c.principles.heading" :items="c.principles.items" />
      <DndDemo :labels="c.dnd" />
    </main>
    <SiteFooter :content="c" :lang="lang" />
  </div>
</template>
