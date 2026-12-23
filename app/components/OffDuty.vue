<script setup lang="ts">
import type { OffDutyItem } from '../lib/content.types'

defineProps<{
  heading: string
  items: OffDutyItem[]
}>()
</script>

<template>
  <section id="off-duty" aria-labelledby="off-duty-title">
    <div class="site-wrap">
      <h2 id="off-duty-title" class="section-title">{{ heading }}</h2>
      <div class="grid md:grid-cols-12 gap-x-10 gap-y-10">
        <article
          v-for="item in items"
          :key="item.id"
          class="off-card md:col-span-6"
          :class="{ 'cat-note': item.id === 'cat' }"
        >
          <h3 class="off-title">{{ item.title }}</h3>
          <p class="prose-measure off-body">{{ item.body }}</p>
          <a
            v-if="item.link"
            :href="item.link.href"
            :target="item.link.external ? '_blank' : undefined"
            :rel="item.link.rel || (item.link.external ? 'noopener' : undefined)"
            class="link-plain off-link"
          >{{ item.link.label }}</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.off-card {
  border-top: 1px solid rgba(23, 35, 61, 0.16);
  padding-top: 22px;
  min-width: 0;
}

.cat-note {
  background-color: var(--pearl);
  border: 1px solid rgba(23, 35, 61, 0.12);
  border-top: 2px solid var(--ink);
  border-radius: 0;
  padding: 24px 26px;
}

.off-title {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 1.3rem;
  line-height: 1.25;
  color: var(--ink);
  margin: 0 0 12px;
}

.off-body {
  margin: 0;
  color: var(--ink);
  font-size: 16px;
}

.off-link {
  margin-top: 12px;
  font-size: 15px;
}
</style>
