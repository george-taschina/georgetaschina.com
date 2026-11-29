<script setup lang="ts">
import { Cpu, Server, Gauge, Award, Layers } from 'lucide-vue-next'

const stackDomains = [
  {
    code: 'DOMAIN 01',
    title: 'AI Engineering, RAG & Agentic Systems',
    icon: Cpu,
    skills: [
      'Production RAG (Hybrid Vector + BM25)',
      'Model Context Protocol (MCP)',
      'PydanticAI & Agents SDK',
      'Claude / OpenAI Tool Harnesses',
      'LLM Evaluation & Golden Datasets',
      'OpenTelemetry / Logfire / Grafana',
      'Local GPU Inference (Qwen3 / Ollama)',
      'Document Ingestion Pipelines',
    ],
  },
  {
    code: 'DOMAIN 02',
    title: 'Distributed Backends & Data Architecture',
    icon: Server,
    skills: [
      'TypeScript (Node.js / fp-ts)',
      'Python',
      'NestJS & Fastify',
      'PostgreSQL & pgvector',
      'Kafka & Event-Driven Systems',
      'MongoDB & Redis',
      'GraphQL & REST Architecture',
      'Domain-Driven Design (DDD)',
    ],
  },
  {
    code: 'DOMAIN 03',
    title: 'Cloud Infrastructure, DevOps & Product Delivery',
    icon: Layers,
    skills: [
      'Google Cloud Platform (GCP)',
      'AWS',
      'Kubernetes (GKE) & Docker',
      'Zero-Downtime Cloud Migrations',
      'Vue 3 / Nuxt 4',
      'React / Next.js',
      'CI/CD & Automated E2E Testing',
      'A/B Experimentation & Conversion Telemetry',
    ],
  },
]

const engineeringPrinciples = [
  {
    title: 'Evaluation Before Deployment',
    body: 'An AI agent without an evaluation harness is an unmonitored liability. Every retrieval pipeline and tool-calling workflow ships with deterministic assertions, rubric-scored judges, and full OpenTelemetry span tracing.',
  },
  {
    title: 'Infrastructure That Survives Real Data',
    body: 'Most AI prototypes fail on enterprise permissions, schema drift, and latency spikes. Eight years of distributed backend engineering ensures ingestion, ACLs, queues, and fallbacks are architected as first-class citizens.',
  },
  {
    title: 'Engineered for Measurable Conversion & Velocity',
    body: 'Whether running paywall and monetization experiments across millions of global learners at TryHackMe or launching B2B vehicle auction workflows at Fleequid (+20–30% conversion), every architectural decision maps to a business metric.',
  },
]
</script>

<template>
  <section id="about" class="py-28 relative border-t border-border/60 bg-card/20">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto">
        <!-- Section Eyebrow -->
        <div class="section-divider mb-12">
          <span>02 // ARCHITECTURE PHILOSOPHY &amp; TECHNICAL STACK</span>
        </div>

        <div class="grid lg:grid-cols-12 gap-12 items-start">
          <!-- Left Column: Executive Narrative & Principles (6 cols) -->
          <div class="lg:col-span-6 space-y-8">
            <div class="space-y-4">
              <h2 class="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]">
                Bridging production systems engineering and
                <span class="text-primary">autonomous AI architecture.</span>
              </h2>

              <p class="text-base text-muted-foreground leading-relaxed">
                Over the past eight years, I have progressed from full-stack product delivery and leading zero-downtime
                Kubernetes migrations as Technology Manager, to architecting high-conversion B2B marketplaces and building
                internal AI software factories and monetization growth engines at
                <span class="text-foreground font-medium">TryHackMe</span>.
              </p>

              <p class="text-base text-muted-foreground leading-relaxed">
                My focus sits at the intersection of <span class="text-foreground font-medium">AI Enablement</span>
                (Model Context Protocol toolchains, evaluated RAG systems, autonomous developer workflows) and
                <span class="text-foreground font-medium">Growth Engineering</span> (high-velocity conversion and payment
                behavior experimentation at global scale).
              </p>
            </div>

            <!-- Engineering Principles -->
            <div class="space-y-4 pt-2">
              <div
                v-for="principle in engineeringPrinciples"
                :key="principle.title"
                class="metric-card"
              >
                <h3 class="text-base font-bold text-foreground mb-1.5">
                  {{ principle.title }}
                </h3>
                <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {{ principle.body }}
                </p>
              </div>
            </div>

            <!-- Executive Credentials Banner -->
            <div class="p-5 rounded-xl bg-secondary/40 border border-border flex items-start gap-4">
              <div class="p-2.5 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
                <Award class="w-5 h-5 text-primary" />
              </div>
              <div class="space-y-1">
                <div class="text-xs font-mono text-primary uppercase tracking-wider">
                  CERTIFIED PRODUCTION AI ARCHITECTURE (NOV 2026)
                </div>
                <div class="text-sm font-bold text-foreground">
                  AI Engineering Buildcamp: From RAG to Agents — Maven (Alexey Grigorev)
                </div>
                <p class="text-xs text-muted-foreground leading-relaxed">
                  Advanced production specialization covering hybrid RAG, PydanticAI &amp; Agents SDK, custom MCP servers,
                  systematic LLM evaluation harnesses, and OpenTelemetry / Grafana / Logfire observability.
                </p>
              </div>
            </div>
          </div>

          <!-- Right Column: Structured Technical Specification Matrix (6 cols) -->
          <div class="lg:col-span-6 space-y-6">
            <div
              v-for="domain in stackDomains"
              :key="domain.code"
              class="arch-panel p-6"
            >
              <div class="flex items-center justify-between mb-4 pb-3 border-b border-border/80">
                <div>
                  <span class="text-[10px] font-mono text-primary uppercase tracking-wider">
                    {{ domain.code }}
                  </span>
                  <h3 class="text-base font-bold text-foreground mt-0.5">
                    {{ domain.title }}
                  </h3>
                </div>
                <div class="p-2 rounded-lg bg-secondary/70 border border-border">
                  <component :is="domain.icon" class="w-4 h-4 text-primary" />
                </div>
              </div>

              <div class="flex flex-wrap gap-2">
                <span
                  v-for="skill in domain.skills"
                  :key="skill"
                  class="tech-tag"
                >
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Current Operational Status Card -->
            <div class="p-5 rounded-xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <span class="relative flex h-2.5 w-2.5 shrink-0">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
                </span>
                <div>
                  <div class="text-xs font-semibold text-foreground">
                    Senior Software Engineer @ TryHackMe
                  </div>
                  <div class="text-[11px] font-mono text-muted-foreground">
                    Selective availability for 4-week AI sprints &amp; B2B advisory
                  </div>
                </div>
              </div>
              <a
                href="#contact"
                class="inline-flex items-center justify-center px-3.5 py-2 text-xs font-mono font-medium bg-secondary border border-border rounded-lg text-foreground hover:border-primary/50 hover:text-primary transition-colors shrink-0"
              >
                Inquire Availability
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
