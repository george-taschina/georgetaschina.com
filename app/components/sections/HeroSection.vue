<script setup lang="ts">
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Activity,
  Layers,
  CheckCircle2,
  Sparkles,
} from 'lucide-vue-next'

const activeLayer = ref<'rag' | 'mcp' | 'eval'>('rag')

const architectureLayers = {
  rag: {
    code: 'LAYER 01 // HYBRID RETRIEVAL & ACL PIPELINE',
    title: 'Permission-Aware Document & Knowledge Ingestion',
    summary:
      'Enterprise connectors (Confluence, Google Drive, GitHub, SQL/PostgreSQL) with semantic + BM25 hybrid search, reranking, and strict source-level access control.',
    specs: [
      { label: 'Retrieval Strategy', value: 'Dense Vector + BM25 Lexical + Cross-Encoder Rerank' },
      { label: 'Access Control', value: 'Document-level ACL enforcement pre-context injection' },
      { label: 'Grounding Guarantee', value: 'Mandatory inline citations mapped to immutable chunk IDs' },
    ],
    telemetry: [
      { metric: 'Context Precision', score: '0.94', status: 'Verified' },
      { metric: 'Hallucination Rate', score: '< 1.2%', status: 'Guarded' },
      { metric: 'P95 Retrieval Latency', score: '180ms', status: 'Optimal' },
    ],
  },
  mcp: {
    code: 'LAYER 02 // MODEL CONTEXT PROTOCOL & AGENT HARNESS',
    title: 'Typed MCP Toolchains & Autonomous Software Factories',
    summary:
      'Production agentic harnesses built with PydanticAI, Claude/OpenAI Agents SDK, and custom MCP servers that execute multi-step workflows with human-in-the-loop approvals.',
    specs: [
      { label: 'Protocol Standard', value: 'Model Context Protocol (MCP) JSON-RPC Server & Client' },
      { label: 'Execution Guardrails', value: 'Strict schema validation, deterministic fallbacks, budget caps' },
      { label: 'Deployment Target', value: 'Cloud-native (GCP / Kubernetes) or air-gapped local GPU (Qwen3 / Ollama)' },
    ],
    telemetry: [
      { metric: 'Tool Call Schema Validity', score: '99.6%', status: 'Strict' },
      { metric: 'Workflow Automation Lift', score: '3.8x', status: 'Measured' },
      { metric: 'Runtime Isolation', score: 'Sandboxed', status: 'Enforced' },
    ],
  },
  eval: {
    code: 'LAYER 03 // EVALUATION HARNESS & LLM OBSERVABILITY',
    title: 'Deterministic & LLM-as-a-Judge Regression Suites',
    summary:
      'Every prompt, model routing decision, and retrieval parameter is benchmarked against golden datasets in CI/CD before reaching production traffic.',
    specs: [
      { label: 'Observability Stack', value: 'OpenTelemetry traces, Logfire, Grafana latency & cost dashboards' },
      { label: 'Evaluation Pipeline', value: 'Automated golden-dataset assertions + rubric-scored LLM judges' },
      { label: 'Conversion & Growth', value: 'A/B experiment instrumentation linking AI quality to business KPIs' },
    ],
    telemetry: [
      { metric: 'Regression Gate', score: 'CI/CD Blocking', status: 'Active' },
      { metric: 'Trace Coverage', score: '100% Spans', status: 'OpenTelemetry' },
      { metric: 'Cost / 1k Queries', score: 'Tracked', status: 'Attributed' },
    ],
  },
}

const currentSpec = computed(() => architectureLayers[activeLayer.value])

const executiveStats = [
  {
    value: '8 Years',
    label: 'Production Engineering',
    description: 'Distributed backends, Kubernetes & AI systems',
  },
  {
    value: 'TryHackMe',
    label: 'AI Enablement & Growth',
    description: 'Senior Software Engineer (Mar 2026 – Present)',
  },
  {
    value: '+20–30%',
    label: 'Conversion Uplift',
    description: 'B2B marketplace & monetization experiments',
  },
  {
    value: 'Zero',
    label: 'Migration Downtime',
    description: 'On-premises monolith to GCP Kubernetes',
  },
]

const socialLinks = [
  { name: 'Email', href: 'mailto:g.taschina@georgetaschina.com', icon: Mail },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/george-taschina/', icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com/george-taschina', icon: Github },
]
</script>

<template>
  <section id="home" class="min-h-screen flex flex-col justify-center relative overflow-hidden pt-28 pb-20">
    <!-- Subtle Architectural Grid Background -->
    <div class="absolute inset-0 arch-grid-bg opacity-60 pointer-events-none" />
    <div class="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/[0.04] to-transparent pointer-events-none" />

    <div class="container mx-auto px-4 relative z-10">
      <div class="max-w-6xl mx-auto">
        <!-- Status & Positioning Bar -->
        <div class="flex flex-wrap items-center gap-3 mb-8">
          <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-secondary/80 border border-border text-xs font-mono">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span class="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span class="text-foreground font-medium">Senior Software Engineer (AI Enablement &amp; Growth) @ TryHackMe</span>
          </div>

          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-mono text-muted-foreground">
            <Sparkles class="w-3.5 h-3.5 text-accent" />
            <span>Advisory &amp; Fixed-Scope 4-Week AI Sprints • EU / UK / US &amp; Piedmont, Italy</span>
          </div>
        </div>

        <!-- Two-Column Executive Hero -->
        <div class="grid lg:grid-cols-12 gap-12 items-start">
          <!-- Left Column: Executive Editorial Statement (7 cols) -->
          <div class="lg:col-span-7 space-y-8">
            <div class="space-y-5">
              <p class="section-eyebrow">
                <span>GEORGE COSMIN TASCHINA // 8 YEARS IN PRODUCTION</span>
              </p>

              <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-balance">
                Production AI Agents,
                <span class="text-primary">Evaluated RAG</span>
                &amp; High-Conversion Systems.
              </h1>

              <p class="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                I architect internal AI software factories, Model Context Protocol (MCP) toolchains,
                and permission-aware retrieval pipelines that survive contact with real enterprise data.
                Backed by eight years of distributed backend architecture, cloud migrations, and high-velocity
                monetization engineering.
              </p>
            </div>

            <!-- Primary CTAs & Direct Connect -->
            <div class="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services"
                class="inline-flex items-center gap-2.5 px-6 py-3.5 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/10"
              >
                <span>Explore 4-Week AI Sprints</span>
                <ArrowRight class="w-4 h-4" />
              </a>

              <a
                href="#experience"
                class="inline-flex items-center gap-2 px-6 py-3.5 bg-card border border-border text-foreground text-sm font-medium rounded-lg hover:border-primary/50 hover:text-primary transition-colors"
              >
                <span>Executive Track Record</span>
              </a>

              <div class="flex items-center gap-2 pl-1">
                <a
                  v-for="link in socialLinks"
                  :key="link.name"
                  :href="link.href"
                  :target="link.name !== 'Email' ? '_blank' : undefined"
                  :rel="link.name !== 'Email' ? 'noopener noreferrer' : undefined"
                  class="p-3 bg-card/80 border border-border rounded-lg text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                  :aria-label="link.name"
                >
                  <component :is="link.icon" class="w-4 h-4" />
                </a>
              </div>
            </div>

            <!-- Key Pillar Badges -->
            <div class="grid sm:grid-cols-3 gap-3 pt-2">
              <div class="p-3.5 rounded-lg bg-card/60 border border-border/80 flex items-start gap-3">
                <Cpu class="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div class="text-xs font-semibold text-foreground">AI Enablement &amp; MCP</div>
                  <div class="text-[11px] text-muted-foreground mt-0.5">Autonomous agents &amp; internal engineering factories</div>
                </div>
              </div>
              <div class="p-3.5 rounded-lg bg-card/60 border border-border/80 flex items-start gap-3">
                <ShieldCheck class="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div class="text-xs font-semibold text-foreground">Evaluated Hybrid RAG</div>
                  <div class="text-[11px] text-muted-foreground mt-0.5">Golden-dataset CI gates &amp; OpenTelemetry traces</div>
                </div>
              </div>
              <div class="p-3.5 rounded-lg bg-card/60 border border-border/80 flex items-start gap-3">
                <Activity class="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <div class="text-xs font-semibold text-foreground">Growth &amp; Conversion</div>
                  <div class="text-[11px] text-muted-foreground mt-0.5">High-traffic A/B paywall &amp; checkout experimentation</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive Reference Architecture Blueprint (5 cols) -->
          <div class="lg:col-span-5">
            <div class="arch-panel">
              <!-- Panel Header -->
              <div class="arch-panel-header">
                <div class="flex items-center gap-2">
                  <Layers class="w-4 h-4 text-primary" />
                  <span class="font-mono text-xs font-medium text-foreground">REFERENCE ARCHITECTURE</span>
                </div>
                <span class="font-mono text-[11px] text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                  v2026.11 • PROD
                </span>
              </div>

              <!-- Interactive Layer Selector Tabs -->
              <div class="grid grid-cols-3 border-b border-border bg-secondary/20 p-1.5 gap-1.5">
                <button
                  type="button"
                  class="px-3 py-2 rounded-md text-xs font-mono font-medium transition-all text-left"
                  :class="activeLayer === 'rag' ? 'bg-card text-primary border border-border shadow-sm' : 'text-muted-foreground hover:text-foreground'"
                  @click="activeLayer = 'rag'"
                >
                  01. Hybrid RAG
                </button>
                <button
                  type="button"
                  class="px-3 py-2 rounded-md text-xs font-mono font-medium transition-all text-left"
                  :class="activeLayer === 'mcp' ? 'bg-card text-primary border border-border shadow-sm' : 'text-muted-foreground hover:text-foreground'"
                  @click="activeLayer = 'mcp'"
                >
                  02. MCP Agents
                </button>
                <button
                  type="button"
                  class="px-3 py-2 rounded-md text-xs font-mono font-medium transition-all text-left"
                  :class="activeLayer === 'eval' ? 'bg-card text-primary border border-border shadow-sm' : 'text-muted-foreground hover:text-foreground'"
                  @click="activeLayer = 'eval'"
                >
                  03. Eval &amp; Ops
                </button>
              </div>

              <!-- Active Layer Specification -->
              <div class="p-6 space-y-5">
                <div>
                  <div class="text-[11px] font-mono text-primary uppercase tracking-wider mb-1">
                    {{ currentSpec.code }}
                  </div>
                  <h2 class="text-base font-semibold text-foreground">
                    {{ currentSpec.title }}
                  </h2>
                  <p class="text-xs text-muted-foreground leading-relaxed mt-1.5">
                    {{ currentSpec.summary }}
                  </p>
                </div>

                <!-- Architectural Specifications -->
                <div class="space-y-2.5 pt-2 border-t border-border/70">
                  <div
                    v-for="spec in currentSpec.specs"
                    :key="spec.label"
                    class="flex flex-col gap-0.5 bg-secondary/30 border border-border/60 rounded-lg px-3.5 py-2.5"
                  >
                    <span class="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      {{ spec.label }}
                    </span>
                    <span class="text-xs font-medium text-foreground">
                      {{ spec.value }}
                    </span>
                  </div>
                </div>

                <!-- Production Telemetry Readout -->
                <div class="pt-2 border-t border-border/70">
                  <div class="flex items-center justify-between mb-2.5">
                    <span class="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      Production Harness Benchmarks
                    </span>
                    <span class="inline-flex items-center gap-1 text-[10px] font-mono text-primary">
                      <CheckCircle2 class="w-3 h-3" />
                      SLO Verified
                    </span>
                  </div>
                  <div class="grid grid-cols-3 gap-2">
                    <div
                      v-for="item in currentSpec.telemetry"
                      :key="item.metric"
                      class="p-2.5 rounded-lg bg-background/70 border border-border/80"
                    >
                      <div class="text-sm font-mono font-semibold text-primary">
                        {{ item.score }}
                      </div>
                      <div class="text-[10px] text-foreground font-medium mt-0.5 leading-tight">
                        {{ item.metric }}
                      </div>
                      <div class="text-[9px] font-mono text-muted-foreground mt-0.5">
                        {{ item.status }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Executive Metrics Strip -->
        <div class="mt-16 pt-10 border-t border-border grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="stat in executiveStats"
            :key="stat.label"
            class="p-5 rounded-xl bg-card/50 border border-border/80"
          >
            <div class="text-2xl sm:text-3xl font-bold font-mono text-primary tracking-tight">
              {{ stat.value }}
            </div>
            <div class="text-sm font-semibold text-foreground mt-1">
              {{ stat.label }}
            </div>
            <div class="text-xs text-muted-foreground mt-0.5">
              {{ stat.description }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
