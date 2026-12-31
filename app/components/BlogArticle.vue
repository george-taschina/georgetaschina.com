<script setup lang="ts">
import type { Locale, SiteContent } from '../lib/content.types'
import { getArticle } from '../lib/articles'
import { SITE_ORIGIN } from '../lib/seo'

const props = defineProps<{ lang: Locale; nav: SiteContent['nav'] }>()
const article = getArticle(props.lang)
const basePath = props.lang === 'it' ? '/blog' : '/en/blog'
const alternate = props.lang === 'it' ? '/en/blog/abracadabra-ai-and-the-human-desire-to-play-god' : '/blog/abracadabra-ai-and-the-human-desire-to-play-god'

useSeoMeta({
  title: `${article.title} — George Taschina`,
  description: article.dek,
  ogTitle: article.title,
  ogDescription: article.dek,
  ogUrl: `${SITE_ORIGIN}${basePath}/${article.slug}`,
  ogType: 'article',
  articlePublishedTime: '2026-12-30',
  articleAuthor: ['George Cosmin Taschina'],
})

useHead({
  link: [
    { rel: 'canonical', href: `${SITE_ORIGIN}${basePath}/${article.slug}` },
    { rel: 'alternate', hreflang: props.lang === 'it' ? 'en' : 'it', href: `${SITE_ORIGIN}${alternate}` },
    { rel: 'alternate', hreflang: props.lang, href: `${SITE_ORIGIN}${basePath}/${article.slug}` },
  ],
})
</script>

<template>
  <div class="site-root">
    <BlogHeader :lang="lang" :nav="nav" :eyebrow="lang === 'it' ? 'Scritti' : 'Writing'" on-article />
    <main id="main" class="article-page">
      <header class="article-hero">
        <div class="site-wrap">
          <a class="back-link link-plain" :href="basePath">← {{ lang === 'it' ? 'Tutti gli scritti' : 'All writing' }}</a>
          <p class="article-kicker">{{ lang === 'it' ? 'Saggio' : 'Essay' }}</p>
          <h1 class="display-title">{{ article.title }}</h1>
          <p class="article-dek article-hero-dek">{{ article.dek }}</p>
          <p class="article-meta">{{ article.date }} <span aria-hidden="true">·</span> {{ article.readTime }}</p>
        </div>
      </header>
      <article class="article-body">
        <div class="site-wrap article-measure">
          <section v-for="(section, index) in article.sections" :key="section.heading || index" class="article-section">
            <h2 v-if="section.heading" class="article-heading">{{ section.heading }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
            <blockquote v-if="section.quote">
              <p>“{{ section.quote }}”</p>
              <cite v-if="section.cite">{{ section.cite }}</cite>
            </blockquote>
          </section>
          <section class="sources-section">
            <h2 class="article-heading">{{ article.sourcesHeading }}</h2>
            <ul>
              <li v-for="source in article.sources" :key="source.href"><a :href="source.href" target="_blank" rel="noopener">{{ source.label }}</a></li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  </div>
</template>

<style scoped>
.article-hero { padding:50px 0 90px; border-bottom:1px solid rgba(23,35,61,.14); background-image:repeating-linear-gradient(to right,transparent 0 27px,rgba(23,35,61,.05) 27px 28px); }
.back-link { margin-bottom:72px; }
.article-kicker { margin:0 0 20px; color:var(--red); font-size:14px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; }
.article-hero .display-title { max-width:900px; font-size:clamp(2.8rem,7vw,6.8rem); }
.article-hero-dek { max-width:58ch; margin:28px 0 20px; color:var(--ink-soft); font-size:clamp(1.1rem,2vw,1.35rem); }
.article-meta { margin:0; color:var(--ink-soft); font-size:14px; }
.article-body { padding:88px 0 140px; }
.article-measure { max-width:760px; }
.article-section { margin-bottom:64px; }
.article-section p, .sources-section li { max-width:62ch; font-size:1.08rem; line-height:1.78; }
.article-section p + p { margin-top:22px; }
.article-heading { margin:0 0 22px; font-family:var(--font-display); font-size:clamp(1.8rem,3vw,2.6rem); line-height:1.12; color:var(--ink); }
.sources-section { border-top:1px solid rgba(23,35,61,.18); padding-top:32px; }
.sources-section ul { margin:0; padding-left:1.2rem; }
.sources-section li + li { margin-top:10px; }
.sources-section a { color:var(--ink); text-decoration:underline; text-decoration-color:rgba(196,37,45,.55); text-underline-offset:4px; }
.sources-section a:hover { color:var(--red); }
@media(max-width:700px){ .article-hero{padding:32px 0 68px}.back-link{margin-bottom:54px}.article-body{padding:64px 0 88px}.article-section{margin-bottom:50px}.article-section p,.sources-section li{font-size:1rem} }
</style>
