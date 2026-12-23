<script setup lang="ts">
import { ref, computed } from 'vue'
import type { SiteContent } from '../lib/content.types'
import {
  dndPresets,
  formatToolTrace,
  DND_RESULTS_JSON_URL,
  DND_REPO_URL,
  DND_LIVE_URL,
} from '../lib/dnd-presets'
import type { DndPresetId } from '../lib/dnd-presets'

defineProps<{
  labels: SiteContent['dnd']
}>()

const activeId = ref<DndPresetId>('hurry')
const activePreset = computed(() => dndPresets.find((p) => p.id === activeId.value) ?? dndPresets[0])
const toolLines = computed(() => formatToolTrace(activePreset.value.tools))

function selectPreset(id: DndPresetId) {
  activeId.value = id
}
</script>

<template>
  <section id="dnd-demo" aria-labelledby="dnd-title">
    <div class="site-wrap">
      <h2 id="dnd-title" class="section-title">{{ labels.heading }}</h2>
      <p class="prose-measure dnd-intro">{{ labels.intro }}</p>
      <p class="prose-measure recorded-note">{{ labels.recordedNotice }}</p>
      <p class="prose-measure score-line">{{ labels.scoreLine }}</p>

      <div class="preset-row flex flex-wrap gap-3" role="group" :aria-label="labels.heading">
        <button
          type="button"
          class="preset-btn"
          data-test="preset-hurry"
          :aria-pressed="activeId === 'hurry'"
          @click="selectPreset('hurry')"
        >{{ labels.presetLabels.hurry }}</button>
        <button
          type="button"
          class="preset-btn"
          data-test="preset-trap"
          :aria-pressed="activeId === 'trap'"
          @click="selectPreset('trap')"
        >{{ labels.presetLabels.trap }}</button>
        <button
          type="button"
          class="preset-btn"
          data-test="preset-offtopic"
          :aria-pressed="activeId === 'offtopic'"
          @click="selectPreset('offtopic')"
        >{{ labels.presetLabels.offtopic }}</button>
      </div>

      <div class="grid lg:grid-cols-12 gap-8 items-start mt-8">
        <div class="lg:col-span-5 min-w-0 space-y-7">
          <div>
            <p class="label-small">{{ labels.questionLabel }}</p>
            <p data-test="dnd-question" class="question-text">“{{ activePreset.question }}”</p>
          </div>

          <div>
            <p class="label-small">{{ labels.toolsLabel }}</p>
            <ul v-if="activePreset.tools.length" data-test="dnd-tools" class="tool-list">
              <li v-for="(line, i) in toolLines" :key="i" class="mono-args">{{ line }}</li>
            </ul>
            <p v-else data-test="dnd-no-tools" class="no-tools-text">{{ labels.noToolsText }}</p>
          </div>
        </div>

        <div class="lg:col-span-7 min-w-0">
          <div class="pearl-panel">
            <p class="label-small answer-label">{{ labels.answerLabel }}</p>
            <p lang="en" data-test="dnd-answer" class="answer-pre">{{ activePreset.answer }}</p>
          </div>
          <p class="meta-line">Scenario #{{ activePreset.scenarioIndex }} — {{ labels.judgePrefix }}: {{ activePreset.judgeLabel }}</p>
          <a :href="DND_RESULTS_JSON_URL" target="_blank" rel="noopener" class="link-plain github-row-link">{{ labels.githubRowLinkLabel }}</a>
        </div>
      </div>

      <div class="bottom-links flex flex-wrap gap-x-8 gap-y-2">
        <a :href="DND_LIVE_URL" target="_blank" rel="noopener" class="link-plain">{{ labels.liveAppLabel }}</a>
        <a :href="DND_REPO_URL" target="_blank" rel="noopener" class="link-plain">{{ labels.sourceLabel }}</a>
        <a :href="DND_RESULTS_JSON_URL" target="_blank" rel="noopener" class="link-plain">{{ labels.allResultsLabel }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dnd-intro {
  font-size: 18px;
  margin: 0 0 14px;
}

.recorded-note {
  font-size: 15px;
  color: var(--ink-soft);
  margin: 0 0 8px;
}

.score-line {
  font-size: 15px;
  color: var(--ink-soft);
  margin: 0;
}

.preset-row {
  margin-top: 28px;
}

.preset-btn {
  min-height: 44px;
  background: transparent;
  color: var(--ink);
  border: 0;
  border-bottom: 2px solid rgba(23, 35, 61, 0.22);
  border-radius: 0;
  padding: 10px 14px 8px;
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 15px;
  line-height: 1.35;
  cursor: pointer;
  text-align: left;
  transition: border-color 120ms ease-out, color 120ms ease-out;
}

.preset-btn:hover {
  border-bottom-color: var(--ink);
}

.preset-btn[aria-pressed="true"] {
  border-bottom-color: var(--red);
  font-weight: 600;
}

.label-small {
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--ink-soft);
  margin: 0 0 8px;
  line-height: 1.4;
}

.question-text {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.8vw, 1.55rem);
  font-style: normal;
  font-weight: 600;
  line-height: 1.28;
  color: var(--ink);
  margin: 0;
  overflow-wrap: anywhere;
}

.tool-list {
  list-style: none;
  padding: 16px;
  margin: 0;
  display: grid;
  gap: 12px;
  background-color: var(--pearl);
  border-top: 2px solid var(--ink);
  border-radius: 2px;
  color: var(--ink);
}

.no-tools-text {
  margin: 0;
  padding: 16px;
  background-color: var(--pearl);
  border-top: 2px solid var(--ink);
  border-radius: 2px;
  color: var(--ink);
  font-size: 15px;
}

.answer-label {
  color: var(--ink-soft);
}

.answer-pre {
  white-space: pre-line;
  margin: 0;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 15.5px;
  line-height: 1.6;
  overflow-wrap: break-word;
}

.meta-line {
  font-family: var(--font-sans);
  font-size: 13px;
  color: var(--ink-soft);
  margin: 12px 0 4px;
}

.github-row-link {
  font-size: 14px;
  min-height: 40px;
}

.bottom-links {
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid rgba(23, 35, 61, 0.14);
}
</style>
