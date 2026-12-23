<script setup lang="ts">
import type { SiteContent, LinkItem } from '../lib/content.types'

defineProps<{
  work: SiteContent['work']
}>()

function externalAttrs(link: LinkItem) {
  return link.external
    ? { target: '_blank', rel: link.rel || 'noopener' }
    : {}
}
</script>

<template>
  <section id="work" aria-labelledby="work-title">
    <div class="site-wrap">
      <h2 id="work-title" class="section-title">{{ work.heading }}</h2>

      <!-- Story 1: ChefHub -->
      <article class="story-block chef-story">
        <div class="grid lg:grid-cols-12 gap-10 items-start">
          <div v-if="work.stories[0].image" class="lg:col-span-5 min-w-0">
            <img
              :src="work.stories[0].image.src"
              :alt="work.stories[0].image.alt"
              :width="work.stories[0].image.width"
              :height="work.stories[0].image.height"
              class="story-img"
            >
          </div>
          <div class="lg:col-span-6 lg:col-start-7 min-w-0">
            <h3 class="story-title">{{ work.stories[0].title }}</h3>
            <p v-if="work.stories[0].role" class="story-role">{{ work.stories[0].role }}</p>
            <p v-for="(para, i) in work.stories[0].paragraphs" :key="i" class="prose-measure story-p">{{ para }}</p>
            <ul v-if="work.stories[0].bullets?.length" class="fact-list">
              <li v-for="(b, i) in work.stories[0].bullets" :key="i">{{ b }}</li>
            </ul>
            <div class="flex flex-wrap gap-x-8 gap-y-2 mt-5">
              <a
                v-for="link in work.stories[0].links"
                :key="link.href"
                :href="link.href"
                v-bind="externalAttrs(link)"
                class="link-plain"
              >{{ link.label }}</a>
            </div>
          </div>
        </div>
      </article>

      <!-- Story 2: TryHackMe + open source -->
      <article class="story-block thm-story">
        <div class="grid lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-6 min-w-0">
            <h3 class="story-title">{{ work.stories[1].title }}</h3>
            <p v-if="work.stories[1].role" class="story-role">{{ work.stories[1].role }}</p>
            <p v-for="(para, i) in work.stories[1].paragraphs" :key="i" class="prose-measure story-p">{{ para }}</p>
            <ul v-if="work.stories[1].bullets?.length" class="fact-list">
              <li v-for="(b, i) in work.stories[1].bullets" :key="i">{{ b }}</li>
            </ul>
          </div>

          <div class="lg:col-span-5 lg:col-start-8 min-w-0 oss-block">
            <h3 class="oss-title">{{ work.openSourceHeading }}</h3>
            <div
              v-for="repo in work.stories[1].repos || []"
              :key="repo.name"
              class="hairline-row repo-row"
            >
              <a :href="repo.href" target="_blank" rel="noopener" class="link-plain repo-link">{{ repo.name }}</a>
              <p class="repo-desc">{{ repo.description }}</p>
            </div>
          </div>
        </div>
      </article>

      <!-- Career track -->
      <div id="experience" class="experience-block">
        <h3 class="experience-title">{{ work.experienceHeading }}</h3>
        <ul class="roles-list">
          <li v-for="role in work.roles" :key="role.company" class="hairline-row role-row">
            <div class="role-main min-w-0">
              <p class="role-head">
                <span class="role-company">{{ role.company }}</span>
              </p>
              <p class="role-title-line">{{ role.title }}</p>
              <p v-if="role.detail" class="role-detail">{{ role.detail }}</p>
            </div>
            <span class="role-period">{{ role.period }}</span>
          </li>
        </ul>
        <a :href="work.linkedinUrl" target="_blank" rel="noopener me" class="link-plain mt-4 inline-flex">{{ work.linkedinLinkLabel }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story-block {
  padding-block: 36px;
  border-top: 1px solid rgba(23, 35, 61, 0.14);
}

.story-block:first-of-type {
  padding-top: 8px;
  border-top: 0;
}

.story-img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid rgba(23, 35, 61, 0.16);
  border-radius: 2px;
}

.story-title {
  font-family: var(--font-display);
  font-style: normal;
  font-weight: 700;
  font-size: clamp(1.6rem, 2.4vw, 2.2rem);
  line-height: 1.15;
  color: var(--ink);
  margin: 0 0 6px;
}

.story-role {
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
  color: var(--ink-soft);
  margin: 0 0 20px;
}

.story-p {
  margin: 0 0 14px;
  color: var(--ink);
}

.fact-list {
  list-style: none;
  padding: 0;
  margin: 20px 0 0;
  display: grid;
  gap: 10px;
  max-width: 62ch;
}

.fact-list li {
  position: relative;
  padding-left: 20px;
  font-size: 15px;
  line-height: 1.55;
  color: var(--ink);
}

.fact-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 9px;
  width: 6px;
  height: 6px;
  background-color: var(--red);
}

.oss-block {
  border-bottom: 1px solid rgba(23, 35, 61, 0.14);
}

.oss-title {
  font-family: var(--font-sans);
  font-style: normal;
  font-weight: 600;
  font-size: 1.1rem;
  color: var(--ink);
  margin: 0 0 14px;
}

.repo-row {
  padding-block: 12px;
}

.repo-link {
  font-weight: 500;
  font-size: 15px;
  overflow-wrap: anywhere;
}

.repo-desc {
  margin: 4px 0 0;
  font-size: 14.5px;
  color: var(--ink-soft);
}

.experience-block {
  margin-top: 40px;
  padding-top: 44px;
  border-top: 2px solid var(--ink);
}

.experience-title {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 1.3rem;
  color: var(--ink);
  margin: 0 0 20px;
}

.roles-list {
  list-style: none;
  padding: 0;
  margin: 0;
  border-bottom: 1px solid rgba(23, 35, 61, 0.14);
}

.role-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
  padding-block: 16px;
}

@media (min-width: 768px) {
  .role-row {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: baseline;
    gap: 24px;
  }
}

.role-head {
  margin: 0;
  font-size: 15.5px;
  line-height: 1.45;
}

.role-company {
  font-weight: 600;
  color: var(--ink);
}

.role-title-line {
  margin: 2px 0 0;
  font-family: var(--font-sans);
  font-size: 15px;
  color: var(--ink);
}

.role-detail {
  margin: 4px 0 0;
  font-size: 14px;
  color: var(--ink-soft);
}

.role-period {
  font-size: 14px;
  color: var(--ink-soft);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
</style>
