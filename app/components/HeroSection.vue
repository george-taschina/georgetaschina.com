<script setup lang="ts">
import type { SiteContent } from '../lib/content.types'

defineProps<{
  hero: SiteContent['hero']
}>()
</script>

<template>
  <section class="pinstripe-bg hero-section" aria-labelledby="hero-title">
    <div class="site-wrap hero-wrap">
      <svg
        class="hero-thread hidden lg:block"
        viewBox="0 0 24 420"
        aria-hidden="true"
        focusable="false"
      >
        <path
          class="red-thread"
          d="M12 0 C 7 140, 16 280, 12 420"
          fill="none"
          stroke="var(--red)"
          stroke-width="1.5"
          stroke-dasharray="420"
          stroke-dashoffset="0"
          style="--thread-len: 420"
        />
      </svg>

      <div class="hero-grid grid lg:grid-cols-12 gap-10 items-start">
        <div class="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1 min-w-0">
          <p class="hero-kicker">{{ hero.kicker }}</p>
          <h1 id="hero-title" class="display-title hero-enter">{{ hero.title }}</h1>
        </div>

        <figure class="hero-figure order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 hero-enter-late">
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

        <div class="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2 min-w-0 hero-body">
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
.hero-section {
  position: relative;
}

.hero-wrap {
  position: relative;
}

.hero-thread {
  position: absolute;
  left: 4px;
  top: 6px;
  width: 20px;
  height: 420px;
  pointer-events: none;
  z-index: 1;
}

.hero-grid {
  position: relative;
  z-index: 2;
}

.hero-kicker {
  font-family: var(--font-sans);
  font-size: 20px;
  color: var(--ink-soft);
  margin: 0 0 16px;
  line-height: 1.4;
}

.hero-body {
  margin-top: -12px;
}

.hero-lead {
  font-family: var(--font-sans);
  font-size: 18px;
  line-height: 1.65;
  color: var(--ink);
  margin: 0 0 28px;
}

@media (min-width: 1024px) {
  .hero-body {
    margin-top: -28px;
  }
}

.hero-figure {
  margin: 0;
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
  min-height: 40px;
}
</style>
