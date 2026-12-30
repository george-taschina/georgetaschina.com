<script setup lang="ts">
import type { Locale, SiteContent } from '../lib/content.types'
import { getArticle } from '../lib/articles'
import { SITE_ORIGIN } from '../lib/seo'

const props = defineProps<{ lang: Locale; nav: SiteContent['nav'] }>()
const article = getArticle(props.lang)
const blogHref = props.lang === 'it' ? '/blog/abracadabra-ai-and-the-human-desire-to-play-god' : '/en/blog/abracadabra-ai-and-the-human-desire-to-play-god'

useSeoMeta({
  title: props.lang === 'it' ? 'Scritti — George Taschina' : 'Writing — George Taschina',
  description: article.dek,
  ogTitle: props.lang === 'it' ? 'Scritti — George Taschina' : 'Writing — George Taschina',
  ogDescription: article.dek,
  ogUrl: `${SITE_ORIGIN}${props.lang === 'it' ? '/blog' : '/en/blog'}`,
  ogType: 'website',
})
</script>

<template>
  <div class="site-root">
    <BlogHeader :lang="lang" :nav="nav" :eyebrow="lang === 'it' ? 'Scritti' : 'Writing'" />
    <main id="main">
      <section class="blog-index-hero">
        <div class="site-wrap">
          <p class="blog-kicker">{{ lang === 'it' ? 'Scritti' : 'Writing' }}</p>
          <h1 class="display-title">{{ lang === 'it' ? 'Idee su tecnologia, linguaggio e desiderio.' : 'Ideas on technology, language, and desire.' }}</h1>
          <p class="blog-intro prose-measure">{{ lang === 'it' ? 'Saggi personali su ciò che costruiamo e sul modo in cui gli strumenti cambiano ciò che immaginiamo possibile.' : 'Personal essays about what we build and how tools change what we imagine to be possible.' }}</p>
        </div>
      </section>
      <section class="blog-list-section">
        <div class="site-wrap">
          <p class="blog-section-label">{{ lang === 'it' ? 'Il primo articolo' : 'The first article' }}</p>
          <article class="article-card">
            <div class="article-card-copy">
              <p class="article-meta">{{ article.date }} · {{ article.readTime }}</p>
              <h2 class="section-title">{{ article.title }}</h2>
              <p class="article-dek">{{ article.dek }}</p>
              <a class="btn-primary" :href="blogHref">{{ lang === 'it' ? 'Leggi l’articolo' : 'Read the article' }}</a>
            </div>
            <div class="article-card-mark" aria-hidden="true">A</div>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.blog-index-hero { padding: clamp(72px, 12vw, 150px) 0 96px; border-bottom:1px solid rgba(23,35,61,.14); background-image:repeating-linear-gradient(to right,transparent 0 27px,rgba(23,35,61,.05) 27px 28px); }
.blog-kicker, .blog-section-label { margin:0 0 20px; color:var(--red); font-size:14px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; }
.blog-index-hero .display-title { max-width: 760px; }
.blog-intro { margin:28px 0 0; color:var(--ink-soft); font-size:1.2rem; }
.blog-list-section { padding:90px 0 140px; }
.article-card { display:grid; grid-template-columns:minmax(0, 1fr) 240px; gap:48px; align-items:stretch; border-top:2px solid var(--ink); padding-top:28px; max-width:1000px; }
.article-card-copy { max-width:720px; }
.article-meta { margin:0 0 22px; color:var(--ink-soft); font-size:14px; }
.article-card .section-title { margin-bottom:18px; max-width:720px; }
.article-dek { max-width:56ch; margin:0 0 28px; font-size:1.1rem; color:var(--ink-soft); }
.article-card-mark { display:flex; align-items:center; justify-content:center; min-height:260px; background:var(--ink); color:var(--paper); font-family:var(--font-display); font-size:clamp(8rem,18vw,15rem); line-height:1; }
@media(max-width:700px){ .blog-index-hero{padding:64px 0 72px}.blog-list-section{padding:64px 0 88px}.article-card{grid-template-columns:1fr;gap:28px}.article-card-mark{min-height:180px;order:-1}.article-card .btn-primary{width:100%} }
</style>
