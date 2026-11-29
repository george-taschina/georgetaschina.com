<script setup lang="ts">
import { ExternalLink, Github, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-vue-next'

const flagshipCaseStudies = [
  {
    code: 'CASE STUDY 01 // AUTONOMOUS MARKETPLACE & AI GROWTH',
    name: 'ChefHub (chefhub.it)',
    role: 'Co-Founder & Lead Systems Architect',
    impact: 'Autonomous AI Outreach + 100+ Programmatic SEO Hubs',
    description:
      'Italy’s private chef marketplace paired with an autonomous AI outreach, lead-qualification, and programmatic customer acquisition engine — architected end-to-end from market validation to cloud production.',
    highlights: [
      'Engineered an autonomous AI lead-qualification and multi-channel outreach pipeline that automates partner onboarding and client matching.',
      'Architected NestJS, Nuxt, and PostgreSQL infrastructure on Google Cloud Run with 100+ programmatic SEO city hubs (>85% Lighthouse performance).',
      'Full lifecycle ownership across product architecture, payment/booking flows, and conversion telemetry.',
    ],
    tech: ['NestJS', 'Nuxt', 'TypeScript', 'PostgreSQL', 'AI Agents', 'GCP Cloud Run'],
    link: 'https://chefhub.it/',
    linkLabel: 'Visit chefhub.it',
  },
  {
    code: 'CASE STUDY 02 // AI ENGINEERING & EVALUATION HARNESSES',
    name: 'Production RAG, MCP & Agentic Harnesses',
    role: 'AI Systems Architect',
    impact: 'Hybrid Search + CI Evaluation Suites + Local GPU Inference',
    description:
      'Enterprise-grade multi-agent orchestration, hybrid vector + lexical RAG pipelines, Model Context Protocol (MCP) servers, and event-driven Confluence-to-ADR ingestion architectures.',
    highlights: [
      'Event-driven document ingestion pipeline converting unstructured Confluence estates into structured ADRs via Claude, Kafka, and Kubernetes.',
      'Deterministic & LLM-as-a-judge evaluation suites instrumented with OpenTelemetry, Logfire, and Grafana observability.',
      'Dual-deployment support across cloud foundation models and private local GPU inference (Qwen3 / Ollama).',
    ],
    tech: ['PydanticAI', 'MCP', 'Claude API', 'Hybrid RAG', 'Kafka', 'Kubernetes', 'OpenTelemetry', 'Qwen3 / Ollama'],
    link: 'https://github.com/george-taschina/confluence-document-parser',
    linkLabel: 'Inspect GitHub Architecture',
    isRepo: true,
  },
  {
    code: 'CASE STUDY 03 // B2B MARKETPLACE & CONVERSION ARCHITECTURE',
    name: 'Fleequid B2B Auction & Warranty Engine',
    role: 'Senior Software Engineer',
    impact: '+20–30% Conversion Rate Increase',
    description:
      'Core transaction, auction, and multi-dimensional warranty architecture for a European B2B commercial vehicle marketplace processing high-value cross-border vehicle sales.',
    highlights: [
      'Designed and shipped a unified offline-to-online sales and order execution workflow that lifted B2B conversion rates by 20–30%.',
      'Architected a multi-dimensional vehicle warranty eligibility and pricing rules engine using Domain-Driven Design.',
      'Integrated real-time auction state machines and high-value B2B payment orchestration.',
    ],
    tech: ['NestJS', 'TypeScript', 'PostgreSQL', 'Nuxt.js', 'Next.js', 'DDD', 'Microservices'],
  },
  {
    code: 'CASE STUDY 04 // CLOUD TRANSFORMATION & HIGH AVAILABILITY',
    name: 'Rivelo Zero-Downtime Cloud Migration',
    role: 'Technology Manager',
    impact: 'Zero-Downtime Migration to GCP Kubernetes',
    description:
      'Complete architectural modernization of a legacy on-premises and hybrid infrastructure into an event-driven Google Cloud Kubernetes (GKE) microservices platform.',
    highlights: [
      'Executed phased strangler-fig migration to GKE Kubernetes and Apache Kafka with zero service interruption to enterprise customers.',
      'Standardized container orchestration, automated CI/CD release gates, and distributed service monitoring.',
      'Led and mentored the engineering team through the transition to cloud-native operational practices.',
    ],
    tech: ['GCP', 'Kubernetes (GKE)', 'Kafka', 'Microservices', 'C#', 'Docker', 'CI/CD'],
  },
]

const additionalSystems = [
  {
    name: 'Facile.it Partner SaaS',
    role: 'Full Stack Engineer',
    metric: 'Functional TypeScript (fp-ts)',
    description:
      'Mission-critical SaaS platform for Italian insurance and financial brokers engineered with strict functional programming patterns (fp-ts), NestJS, React, and comprehensive E2E test suites.',
    tech: ['NestJS', 'fp-ts', 'React', 'TypeScript', 'MongoDB', 'GCP'],
  },
  {
    name: 'WiFi Italia (National Public Infrastructure)',
    role: 'React Native Engineer',
    metric: 'National-Scale Mobile App',
    description:
      'Resolved critical iOS/Android native build and signing bottlenecks for Italy’s national public WiFi mobile application, unblocking release pipelines across the engineering organization.',
    tech: ['React Native', 'iOS', 'Android', 'Mobile CI/CD'],
  },
  {
    name: 'Hiwo Event Network Platform',
    role: 'Backend Architect',
    metric: 'High-Throughput Fastify APIs',
    description:
      'Cloud-native backend architecture and GCP migration for a B2B event industry network, featuring high-throughput Fastify REST APIs and automated integration testing.',
    tech: ['Fastify', 'TypeScript', 'MongoDB', 'GCP'],
  },
]
</script>

<template>
  <section id="projects" class="py-28 relative border-t border-border/60 bg-card/20">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto">
        <!-- Section Eyebrow -->
        <div class="section-divider mb-12">
          <span>04 // FLAGSHIP CASE STUDIES &amp; PRODUCTION SYSTEMS</span>
        </div>

        <!-- Section Heading -->
        <div class="max-w-3xl mb-16 space-y-4">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
            Systems engineered for
            <span class="text-primary">real traffic, real data, and measurable ROI.</span>
          </h2>
          <p class="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Selected production architectures spanning autonomous AI agents, evaluated RAG pipelines,
            high-conversion B2B marketplaces, and zero-downtime cloud transformations.
          </p>
        </div>

        <!-- Flagship 2x2 Case Study Grid -->
        <div class="grid lg:grid-cols-2 gap-8 mb-16">
          <div
            v-for="study in flagshipCaseStudies"
            :key="study.name"
            class="arch-panel p-6 sm:p-8 flex flex-col justify-between hover-lift"
          >
            <div>
              <!-- Top Metadata Row -->
              <div class="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-border/70">
                <span class="text-[11px] font-mono text-primary uppercase tracking-wider">
                  {{ study.code }}
                </span>
                <a
                  v-if="study.link"
                  :href="study.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-xs font-mono text-foreground hover:text-primary transition-colors"
                >
                  <Github v-if="study.isRepo" class="w-3.5 h-3.5 text-primary" />
                  <span>{{ study.linkLabel }}</span>
                  <ExternalLink class="w-3.5 h-3.5 text-primary" />
                </a>
              </div>

              <!-- Title & Role -->
              <div class="mb-4">
                <h3 class="text-2xl font-bold text-foreground">
                  {{ study.name }}
                </h3>
                <p class="text-xs font-mono text-accent mt-1">
                  {{ study.role }}
                </p>
              </div>

              <!-- Impact Callout Badge -->
              <div class="mb-5">
                <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/25 text-xs font-mono font-medium text-primary">
                  <Sparkles class="w-3.5 h-3.5" />
                  <span>{{ study.impact }}</span>
                </div>
              </div>

              <!-- Executive Summary -->
              <p class="text-sm text-muted-foreground leading-relaxed mb-5">
                {{ study.description }}
              </p>

              <!-- Architectural Highlights -->
              <ul class="space-y-2.5 mb-6">
                <li
                  v-for="highlight in study.highlights"
                  :key="highlight"
                  class="text-xs sm:text-sm text-secondary-foreground/90 flex items-start gap-2.5 leading-relaxed"
                >
                  <span class="text-primary font-mono mt-0.5">→</span>
                  <span>{{ highlight }}</span>
                </li>
              </ul>
            </div>

            <!-- Tech Stack Footer -->
            <div class="flex flex-wrap gap-2 pt-4 border-t border-border/70">
              <span
                v-for="tech in study.tech"
                :key="tech"
                class="tech-tag"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>

        <!-- Additional Production Deliveries -->
        <div class="pt-8 border-t border-border/60">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xs font-mono uppercase tracking-[0.16em] text-primary">
              ADDITIONAL ENTERPRISE &amp; PUBLIC-SECTOR DELIVERIES
            </h3>
          </div>

          <div class="grid md:grid-cols-3 gap-6">
            <div
              v-for="project in additionalSystems"
              :key="project.name"
              class="p-6 rounded-xl bg-card/70 border border-border hover:border-primary/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-[11px] font-mono text-primary">{{ project.role }}</span>
                  <span class="text-[11px] font-mono text-muted-foreground bg-secondary/60 px-2 py-0.5 rounded border border-border">
                    {{ project.metric }}
                  </span>
                </div>
                <h4 class="text-lg font-bold text-foreground mb-2">
                  {{ project.name }}
                </h4>
                <p class="text-xs text-muted-foreground leading-relaxed mb-4">
                  {{ project.description }}
                </p>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-3 border-t border-border/60">
                <span
                  v-for="tech in project.tech"
                  :key="tech"
                  class="px-2 py-0.5 text-[11px] font-mono rounded bg-secondary/40 text-muted-foreground border border-border/70"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
