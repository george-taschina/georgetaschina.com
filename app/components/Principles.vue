<script setup lang="ts">
import type { PrincipleItem } from '../lib/content.types'

defineProps<{
  heading: string
  items: PrincipleItem[]
}>()
</script>

<template>
  <section id="approach" aria-labelledby="approach-title">
    <div class="site-wrap">
      <h2 id="approach-title" class="section-title">{{ heading }}</h2>
      <div class="principles-list">
        <div v-for="item in items" :key="item.title" class="hairline-row grid md:grid-cols-12 gap-3 py-7">
          <h3 class="principle-title md:col-span-4">{{ item.title }}</h3>
          <p class="principle-body md:col-span-7 md:col-start-5">{{ item.body }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.principles-list {
  border-bottom: 1px solid rgba(23, 35, 61, 0.14);
}

.principle-title {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 1.15rem;
  line-height: 1.35;
  color: var(--ink);
  margin: 0;
}

.principle-body {
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.6;
  color: var(--ink);
  margin: 0;
}
</style>
