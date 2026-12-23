<script setup lang="ts">
import type { SiteContent } from '../lib/content.types'

defineProps<{
  hero: SiteContent['hero']
}>()
</script>

<template>
  <section class="pinstripe-bg hero-section" aria-labelledby="hero-title">
    <div class="site-wrap">
      <div class="hero-inner">
        <div class="hero-head min-w-0">
          <div class="hero-red-bar" aria-hidden="true"></div>
          <h1 id="hero-title" class="display-title hero-enter">
            <span class="h1-greet">{{ hero.kicker }}</span> {{ hero.title }}
          </h1>
        </div>

        <figure class="hero-figure hero-enter-late">
          <div class="portrait-mat">
            <div class="portrait-frame">
              <img
                src="/images/george-portrait.jpg"
                :alt="hero.photoAlt"
                width="960"
                height="1440"
                fetchpriority="high"
                decoding="async"
                class="block w-full h-auto"
              >
            </div>
          </div>
          <figcaption class="hero-caption">
            <span class="caption-text">{{ hero.photoCaption }}</span>
            <a class="link-plain caption-link" :href="hero.igUrl" target="_blank" rel="noopener me">{{ hero.igLinkLabel }}</a>
          </figcaption>
        </figure>

        <div class="hero-body min-w-0">
          <p class="prose-measure hero-lead hero-enter hero-enter-late">{{ hero.lead }}</p>
          <div class="flex flex-wrap items-center gap-6">
            <a class="btn-primary" href="mailto:g.taschina@georgetaschina.com">{{ hero.primaryCta }}</a>
            <a class="link-plain" href="#dnd-demo">{{ hero.secondaryCta }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Mobile (default): natural vertical flow — H1 -> portrait -> lead/CTAs */
.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.hero-red-bar {
  width: 56px;
  height: 3px;
  background-color: var(--red);
  margin-bottom: 20px;
}

.display-title {
  margin-bottom: 28px;
}

.h1-greet {
  display: block;
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: clamp(1rem, 2.2vw, 1.25rem);
  letter-spacing: 0;
  line-height: 1.35;
  color: var(--ink-soft);
  margin-bottom: 0.55em;
}

.hero-figure {
  margin: 0 0 32px;
}

.hero-lead {
  font-family: var(--font-sans);
  font-size: 18px;
  line-height: 1.65;
  color: var(--ink);
  margin: 0 0 28px;
}

.portrait-mat {
  background-color: var(--pearl);
  padding: 14px 14px 18px;
  border: 1px solid rgba(23, 35, 61, 0.1);
}

.portrait-frame {
  transform: rotate(-1.2deg);
  margin: 0;
}

.hero-caption {
  margin-top: 14px;
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--ink-soft);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.caption-link {
  font-size: 14px;
}

/* Tablet portrait (768-1023px): compact side-by-side so lead and CTAs are on the first screen */
@media (min-width: 768px) and (max-width: 1023px) {
  .hero-inner {
    position: relative;
    min-height: 560px;
  }

  .hero-head, .hero-body {
    max-width: 58%;
  }

  .hero-figure {
    position: absolute;
    top: 0;
    right: 0;
    width: 40%;
    max-width: 310px;
    margin: 0;
  }
}

/* Desktop: text flows naturally on left, portrait pinned top-right */
@media (min-width: 1024px) {
  .hero-inner {
    display: block;
    position: relative;
    min-height: 730px;
  }

  .hero-head {
    max-width: 58%;
  }

  .hero-body {
    max-width: 58%;
  }

  .hero-figure {
    position: absolute;
    top: 0;
    right: 0;
    width: 36%;
    max-width: 390px;
    margin: 0;
  }
}
</style>
