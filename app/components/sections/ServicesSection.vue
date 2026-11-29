<script setup lang="ts">
import {
  Check,
  X,
  ArrowRight,
  ExternalLink,
  Github,
  Building2,
  Cpu,
  FileSearch,
  Award,
  ShieldCheck,
} from 'lucide-vue-next'

const DEMO_REPO = 'https://github.com/george-taschina/confluence-document-parser'
const CONTACT_SPRINT = 'mailto:g.taschina@georgetaschina.com?subject=4-Week%20Production%20AI%20%2F%20RAG%20Sprint%20Discovery'
const CONTACT_VOUCHER = 'mailto:g.taschina@georgetaschina.com?subject=Consulenza%20AI%20Sartoriale%20%2F%20Voucher%20Digitalizzazione%20PMI%202026'

const engagementPillars = [
  {
    code: 'ENGAGEMENT 01',
    icon: FileSearch,
    title: 'Production RAG & Knowledge Assistants',
    subtitle: 'Fixed-Scope 4-Week Engineering Sprint',
    description:
      'Turn fragmented enterprise documentation (Confluence, Google Drive, Notion, PDFs, SQL) into an audited, permission-aware knowledge assistant with mandatory source citations and automated evaluation.',
    deliverables: [
      'Hybrid ingestion & semantic + lexical (BM25) chunking pipeline',
      'Document-level ACL & permission enforcement prior to retrieval',
      'Web or Slack/Teams interface with inline verifiable citations',
      'Golden-dataset evaluation harness & OpenTelemetry trace dashboard',
    ],
  },
  {
    code: 'ENGAGEMENT 02',
    icon: Cpu,
    title: 'Internal AI Enablement & MCP Factories',
    subtitle: 'Autonomous Agent & Engineering Velocity',
    description:
      'Custom Model Context Protocol (MCP) servers, PydanticAI / Claude agent harnesses, and automated engineering workflows that eliminate repetitive operational toil across product and support teams.',
    deliverables: [
      'Custom JSON-RPC MCP tool servers connected to internal APIs & DBs',
      'Deterministic guardrails, schema validation & human-in-the-loop gates',
      'Cloud deployment (GCP / AWS / Kubernetes) or private local GPU (Qwen3 / Ollama)',
      'Full team onboarding, architectural ADRs & handover runbooks',
    ],
  },
  {
    code: 'ENGAGEMENT 03',
    icon: Building2,
    title: 'B2B AI Advisory & PMI Digitalization (Italy / EU)',
    subtitle: 'AI Sartoriale & Institutional Grant Readiness',
    description:
      'Tailored AI automation ("AI Sartoriale") and technical architecture for Italian SMEs and European B2B companies — structured to qualify for regional and Chamber of Commerce digitalization grants.',
    deliverables: [
      'Eligible technical scope for Voucher Digitalizzazione PMI 2026 (CCIAA Alessandria-Asti & Regione Piemonte)',
      'Automated document processing, technical quote generation & CRM agents',
      'GDPR-compliant data residency & private model deployment options',
      'Executive ROI metrics tied directly to operational hours saved or conversion lift',
    ],
  },
]

const sprintIncludes = [
  'Ingestion, hybrid indexing & reranking over your real document estate',
  'Strict permission & role-based access control alignment',
  'Production interface with verifiable citations back to source sections',
  'Automated evaluation harness (CI regression suite + LLM-as-a-judge)',
  'Deployment on your cloud or private infrastructure with full handover docs',
]

const sprintExcludes = [
  'Open-ended "AI strategy decks" without shipped production software',
  'Pre-training or expensive foundation model fine-tuning when RAG + tools solve it',
  'Mandatory lock-in retainers after the 4-week handover is complete',
]

const timelineSteps = [
  {
    n: '01',
    phase: 'Discovery Call (20 Min)',
    title: 'Scope & Metric Alignment',
    body: 'We define one high-impact workflow and one measurable acceptance metric. If a 4-week sprint is not the right technical fit, I tell you immediately.',
  },
  {
    n: '02',
    phase: 'Week 1',
    title: 'Ingestion & Retrieval Spine',
    body: 'Infrastructure provisioning, data connectors, hybrid vector + lexical indexing, and baseline evaluation dataset assembled from real queries.',
  },
  {
    n: '03',
    phase: 'Weeks 2–3',
    title: 'Agent Harness, ACLs & Evaluation',
    body: 'MCP tool integration, permission filtering, citation verification, and iterative optimization against the golden evaluation benchmark.',
  },
  {
    n: '04',
    phase: 'Week 4',
    title: 'Production Handover & Telemetry',
    body: 'Deployed to your environment with OpenTelemetry/Grafana observability, architectural documentation, and live engineering walkthrough.',
  },
]
</script>

<template>
  <section id="services" class="py-28 relative border-t border-border/60">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto">
        <!-- Section Eyebrow -->
        <div class="section-divider mb-12">
          <span>01 // ADVISORY &amp; PRODUCTION AI SPRINTS</span>
        </div>

        <!-- Section Heading -->
        <div class="grid lg:grid-cols-12 gap-8 items-end mb-16">
          <div class="lg:col-span-8 space-y-4">
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
              One engineering sprint. One production system.
              <span class="text-primary">Delivered in four weeks.</span>
            </h2>
            <p class="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              No open-ended billing, no slide-deck consulting. You receive a production-hardened AI assistant,
              RAG pipeline, or MCP agent workflow running on your own infrastructure — complete with an automated
              evaluation harness that proves its accuracy.
            </p>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-secondary/60 border border-border text-xs font-mono text-foreground">
              <ShieldCheck class="w-4 h-4 text-primary" />
              <span>Fixed Scope • Fixed Price • Full IP Ownership</span>
            </div>
          </div>
        </div>

        <!-- Three Core Engagement Pillars -->
        <div class="grid lg:grid-cols-3 gap-6 mb-16">
          <div
            v-for="pillar in engagementPillars"
            :key="pillar.code"
            class="arch-panel p-6 flex flex-col justify-between hover-lift"
          >
            <div>
              <div class="flex items-center justify-between mb-4">
                <span class="text-[11px] font-mono text-primary uppercase tracking-wider">
                  {{ pillar.code }}
                </span>
                <div class="p-2 rounded-lg bg-secondary/70 border border-border">
                  <component :is="pillar.icon" class="w-4 h-4 text-primary" />
                </div>
              </div>

              <h3 class="text-xl font-bold text-foreground mb-1">
                {{ pillar.title }}
              </h3>
              <p class="text-xs font-mono text-accent mb-4">
                {{ pillar.subtitle }}
              </p>

              <p class="text-sm text-muted-foreground leading-relaxed mb-6">
                {{ pillar.description }}
              </p>
            </div>

            <div class="pt-4 border-t border-border/70">
              <div class="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
                Key Deliverables
              </div>
              <ul class="space-y-2">
                <li
                  v-for="item in pillar.deliverables"
                  :key="item"
                  class="text-xs text-secondary-foreground flex items-start gap-2"
                >
                  <Check class="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- 4-Week Execution Blueprint & Scope Specification -->
        <div class="grid lg:grid-cols-12 gap-8 mb-16">
          <!-- Left: 4-Week Timeline (7 cols) -->
          <div class="lg:col-span-7 arch-panel p-6 sm:p-8">
            <div class="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <div>
                <span class="text-[11px] font-mono text-primary uppercase tracking-wider">EXECUTION PROTOCOL</span>
                <h3 class="text-xl font-bold text-foreground mt-0.5">4-Week Delivery Architecture</h3>
              </div>
              <span class="text-xs font-mono text-muted-foreground">Sprint Cadence</span>
            </div>

            <div class="grid sm:grid-cols-2 gap-4">
              <div
                v-for="step in timelineSteps"
                :key="step.n"
                class="p-4 rounded-lg bg-secondary/30 border border-border/80 flex flex-col justify-between"
              >
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-mono font-semibold text-primary">{{ step.phase }}</span>
                    <span class="text-xs font-mono text-muted-foreground">{{ step.n }}</span>
                  </div>
                  <h4 class="text-sm font-bold text-foreground mb-1.5">{{ step.title }}</h4>
                  <p class="text-xs text-muted-foreground leading-relaxed">{{ step.body }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Scope Contract (5 cols) -->
          <div class="lg:col-span-5 flex flex-col gap-6">
            <div class="metric-card flex-1">
              <h3 class="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                <Check class="w-4 h-4 text-primary" />
                Included in Every Sprint
              </h3>
              <ul class="space-y-2.5">
                <li
                  v-for="item in sprintIncludes"
                  :key="item"
                  class="text-xs text-muted-foreground flex items-start gap-2.5"
                >
                  <span class="text-primary font-mono mt-0.5">→</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div class="p-6 rounded-xl bg-card/60 border border-border">
              <h3 class="text-base font-bold text-foreground mb-3 flex items-center gap-2">
                <X class="w-4 h-4 text-muted-foreground" />
                Deliberately Out of Scope
              </h3>
              <ul class="space-y-2">
                <li
                  v-for="item in sprintExcludes"
                  :key="item"
                  class="text-xs text-muted-foreground flex items-start gap-2.5"
                >
                  <span class="text-muted-foreground font-mono mt-0.5">×</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Reference Implementation & Italian B2B / CCIAA Grant Callout -->
        <div class="grid lg:grid-cols-12 gap-6">
          <!-- Open-Source Reference Spine -->
          <div class="lg:col-span-7 arch-panel p-6 sm:p-8 flex flex-col justify-between">
            <div class="space-y-3">
              <div class="inline-flex items-center gap-2 text-xs font-mono text-primary">
                <span>OPEN-SOURCE REFERENCE IMPLEMENTATION</span>
              </div>
              <h3 class="text-xl font-bold text-foreground">
                Event-Driven Confluence-to-ADR Ingestion &amp; Retrieval Spine
              </h3>
              <p class="text-sm text-muted-foreground leading-relaxed">
                Inspect the production architecture I use to ingest enterprise Confluence workspaces, extract structured
                Architectural Decision Records (ADRs) with Claude, stream updates via Kafka, and run containerized
                workloads on Kubernetes.
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-border/70">
              <a
                :href="CONTACT_SPRINT"
                class="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground text-xs font-mono font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                <span>Schedule 20-Min Discovery Call</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </a>

              <a
                :href="DEMO_REPO"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2.5 bg-secondary/60 border border-border text-foreground text-xs font-mono rounded-lg hover:border-primary/50 hover:text-primary transition-colors"
              >
                <Github class="w-3.5 h-3.5" />
                <span>Inspect Architecture on GitHub</span>
                <ExternalLink class="w-3 h-3" />
              </a>
            </div>
          </div>

          <!-- Italian SME & Institutional Grant Advisory Box -->
          <div class="lg:col-span-5 arch-panel p-6 sm:p-8 bg-gradient-to-br from-card via-card to-secondary/40 flex flex-col justify-between">
            <div class="space-y-3">
              <div class="inline-flex items-center gap-2 text-xs font-mono text-accent">
                <Award class="w-4 h-4" />
                <span>ITALY &amp; PIEDMONT B2B ADVISORY</span>
              </div>
              <h3 class="text-xl font-bold text-foreground">
                AI Sartoriale &amp; Voucher Digitalizzazione PMI 2026
              </h3>
              <p class="text-xs text-muted-foreground leading-relaxed">
                Based in Alessandria (Piedmont), I partner directly with Italian SMEs and industrial teams to design and deploy
                bespoke AI automations (<span class="text-foreground font-medium">AI Sartoriale</span>) — structured in compliance with
                <span class="text-foreground font-medium">Camera di Commercio Alessandria-Asti</span> and
                <span class="text-foreground font-medium">Regione Piemonte</span> digitalization grant frameworks.
              </p>
            </div>

            <div class="pt-6 mt-6 border-t border-border/70">
              <a
                :href="CONTACT_VOUCHER"
                class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-primary/60 text-primary text-xs font-mono font-medium rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <span>Richiedi Valutazione Tecnica / Bando PMI</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
