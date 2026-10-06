<script setup lang="ts">
import { Check, X, ArrowRight, ExternalLink, Github } from 'lucide-vue-next'

// TODO: set this to the live demo URL once it ships (target: 7 Oct 2026).
// While empty the CTA falls back to a "send me the link" mailto, so the page
// stays honest and clickable before the demo is up.
const DEMO_URL = ''
const DEMO_REPO = 'https://github.com/george-taschina/confluence-document-parser'
const CONTACT = 'mailto:g.taschina@georgetaschina.com?subject=20-minute%20AI%20sprint%20call'
const DEMO_REQUEST = 'mailto:g.taschina@georgetaschina.com?subject=Send%20me%20the%20AI%20demo%20link'

const includes = [
  'Ingestion and chunking pipeline over your document estate',
  'Retrieval that respects your existing permissions',
  'Team-facing chat interface with citations back to the source',
  'Evaluation harness, so you can tell when it is wrong',
  'Deployment to your infrastructure, plus handover documentation',
]

const excludes = [
  'Fine-tuning foundation models',
  'Reorganising your document estate',
  'Open-ended support after handover',
]

const steps = [
  {
    n: '01',
    title: 'Call',
    body: 'Twenty minutes. We agree the one system and the one metric. If a sprint is not the right answer, I will say so.',
  },
  {
    n: '02',
    title: 'Week 1',
    body: 'Access granted, ingestion pipeline built, retrieval spine standing on your real data.',
  },
  {
    n: '03',
    title: 'Weeks 2–3',
    body: 'Chat interface, permissions, evaluation harness, and iteration against the metric.',
  },
  {
    n: '04',
    title: 'Week 4',
    body: 'Running on your infrastructure, demoed to your team, documented and handed over.',
  },
]
</script>

<template>
  <section id="services" class="py-24 relative">
    <div class="container mx-auto px-4">
      <!-- Section header -->
      <div class="section-divider mb-16">
        <span class="font-mono">01. services.ts</span>
      </div>

      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          One sprint. One deliverable.
          <span class="text-primary glow-text">Four weeks.</span>
        </h2>
        <p class="text-muted-foreground mb-12 max-w-3xl">
          No retainers, no "AI strategy workshops", no paid discovery phase. You get one
          working system running on your own documents — plus the number that tells you
          whether it worked.
          <span class="text-muted-foreground font-mono text-lg ml-2">// fixed scope, fixed price</span>
        </p>

        <!-- Offer + in/out of scope -->
        <div class="grid lg:grid-cols-2 gap-6 mb-16">
          <!-- sprint.config.ts -->
          <div class="terminal-window">
            <div class="terminal-header">
              <div class="terminal-dot bg-red-500" />
              <div class="terminal-dot bg-yellow-500" />
              <div class="terminal-dot bg-green-500" />
              <span class="ml-4 text-xs text-muted-foreground font-mono">sprint.config.ts</span>
            </div>
            <div class="terminal-body text-sm space-y-1">
              <p class="code-keyword">const</p>
              <p class="text-foreground">sprint = {</p>
              <p class="pl-4"><span class="code-property">duration</span>: <span class="code-string">"4 weeks"</span>,</p>
              <p class="pl-4"><span class="code-property">deliverable</span>: <span class="code-string">"internal AI assistant, live on your docs"</span>,</p>
              <p class="pl-4"><span class="code-property">sources</span>: [<span class="code-string">"Confluence"</span>, <span class="code-string">"Drive"</span>, <span class="code-string">"Wiki"</span>, <span class="code-string">"PDFs"</span>],</p>
              <p class="pl-4"><span class="code-property">metric</span>: <span class="code-string">"one number we agree before day one"</span>,</p>
              <p class="pl-4"><span class="code-property">scope</span>: <span class="code-string">"fixed — written down, signed off"</span>,</p>
              <p class="pl-4"><span class="code-property">price</span>: <span class="code-string">"flat — quoted after the 20-min call"</span>,</p>
              <p class="pl-4"><span class="code-property">status</span>: <span class="code-string">"booking next sprint"</span></p>
              <p>}</p>
            </div>
          </div>

          <!-- Scope -->
          <div class="grid gap-6">
            <div class="metric-card">
              <h3 class="font-bold mb-4 flex items-center gap-2">
                <Check class="w-5 h-5 text-primary" />
                What you get
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="item in includes"
                  :key="item"
                  class="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span class="text-primary mt-1">→</span>
                  {{ item }}
                </li>
              </ul>
            </div>

            <div class="p-5 border border-border rounded-lg">
              <h3 class="font-bold mb-4 flex items-center gap-2">
                <X class="w-5 h-5 text-muted-foreground" />
                What it does not include
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="item in excludes"
                  :key="item"
                  class="text-sm text-muted-foreground flex items-start gap-2"
                >
                  <span class="text-muted-foreground mt-1">×</span>
                  {{ item }}
                </li>
              </ul>
              <p class="text-xs text-muted-foreground font-mono mt-4">
                // this is why the price is flat
              </p>
            </div>
          </div>
        </div>

        <!-- How it works -->
        <div class="mb-16">
          <h3 class="font-mono text-sm text-muted-foreground mb-6">
            <span class="text-primary">$</span> how-it-works --timeline
          </h3>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              v-for="step in steps"
              :key="step.n"
              class="p-5 border border-border rounded-lg hover:border-primary/50 transition-colors"
            >
              <div class="text-2xl font-bold text-primary font-mono mb-2">{{ step.n }}</div>
              <h4 class="font-bold mb-2">{{ step.title }}</h4>
              <p class="text-sm text-muted-foreground">{{ step.body }}</p>
            </div>
          </div>
        </div>

        <!-- Demo + credibility -->
        <div class="terminal-window">
          <div class="terminal-header">
            <div class="terminal-dot bg-red-500" />
            <div class="terminal-dot bg-yellow-500" />
            <div class="terminal-dot bg-green-500" />
            <span class="ml-4 text-xs text-muted-foreground font-mono">demo.sh</span>
          </div>
          <div class="terminal-body">
            <div class="grid md:grid-cols-2 gap-8 items-start">
              <div class="space-y-3">
                <p><span class="text-muted-foreground">$</span> <span class="code-function">open</span> <span class="code-string">"./internal-assistant"</span></p>
                <p class="text-muted-foreground">
                  A working assistant over a real Confluence export — ingestion, retrieval,
                  answers with citations. <span class="text-foreground">Same pipeline you would get.</span>
                </p>
                <p class="text-muted-foreground text-sm">
                  Built by a backend engineer with <span class="text-foreground">8 years in production</span>:
                  zero-downtime GCP migration, +30% conversion lift, and years leading teams.
                  I build the retrieval and infrastructure parts that make demos survive real data.
                </p>
              </div>

              <div class="flex flex-col sm:flex-row md:flex-col gap-3">
                <a
                  v-if="DEMO_URL"
                  :href="DEMO_URL"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors"
                >
                  Open the live demo
                  <ArrowRight class="w-4 h-4" />
                </a>
                <a
                  v-else
                  :href="DEMO_REQUEST"
                  class="inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors"
                >
                  Request the demo link
                  <ArrowRight class="w-4 h-4" />
                </a>

                <a
                  :href="DEMO_REPO"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 px-5 py-3 border border-border text-foreground font-medium rounded hover:border-primary hover:text-primary transition-colors"
                >
                  <Github class="w-4 h-4" />
                  Source
                  <ExternalLink class="w-3.5 h-3.5" />
                </a>

                <a
                  :href="CONTACT"
                  class="inline-flex items-center justify-center gap-2 px-5 py-3 border border-primary text-primary font-medium rounded hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Book the 20-min call
                  <ArrowRight class="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
