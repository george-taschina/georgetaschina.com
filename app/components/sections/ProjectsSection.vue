<script setup lang="ts">
import { ExternalLink, Folder, Star } from 'lucide-vue-next'

const projects = [
  {
    name: 'Document-to-ADR Pipeline',
    role: 'RAG / AI Engineering',
    description:
      'Event-driven pipeline that ingests Confluence pages and turns them into structured ADRs using Claude, Kafka and Kubernetes.',
    impact: 'Open source',
    tech: ['Claude', 'Kafka', 'Kubernetes', 'TypeScript'],
    highlights: [
      'Document ingestion grounded in real enterprise content',
      'Event-driven, deployed on Kubernetes',
      'The retrieval spine behind the live assistant demo',
    ],
    link: 'https://github.com/george-taschina/confluence-document-parser',
    featured: true,
  },
  {
    name: 'ChefHub',
    role: 'Cofounder & Lead Developer',
    description: "Italy's premier culinary professional marketplace. Cofounded and entirely built from market research to production.",
    impact: '80%+ Lighthouse',
    tech: ['NestJS', 'Nuxt.js', 'PostgreSQL', 'GCP'],
    highlights: [
      '100+ SEO-optimized city pages',
      '60% faster bug resolution',
      'Full-stack ownership',
    ],
    link: 'https://chefhub.it/',
    featured: true,
  },
  {
    name: 'Fleequid Marketplace',
    role: 'Senior Software Engineer',
    description: 'B2B commercial vehicle marketplace with complex auction systems, payment integrations, and warranty engines.',
    impact: '+30% Conversions',
    tech: ['NestJS', 'Nuxt.js', 'PostgreSQL', 'Microservices'],
    highlights: [
      'Multi-dimensional warranty eligibility engine',
      'Offline sales workflow increasing conversions',
      'Domain-driven design architecture',
    ],
    featured: true,
  },
  {
    name: 'Rivelo Platform Migration',
    role: 'Technology Manager',
    description: 'Led complete cloud migration from on-premises/hybrid AWS-Azure to GCP Kubernetes microservices.',
    impact: '0 Downtime',
    tech: ['GCP', 'Kubernetes', 'Microservices', 'Kafka'],
    highlights: [
      'Zero-downtime migration',
      'Cloud-native architecture redesign',
      'Team mentorship and leadership',
    ],
    featured: true,
  },
  {
    name: 'Facile.it Partner',
    role: 'Full Stack Developer',
    description: 'SaaS service for insurance brokers built with functional programming paradigms.',
    tech: ['NestJS', 'fp-ts', 'React', 'MongoDB', 'GCP'],
    highlights: [
      'Functional programming with fp-ts',
      'Comprehensive test coverage',
      'Agile/Kanban workflows',
    ],
  },
  {
    name: 'WiFi Italia',
    role: 'React Native Engineer',
    description: 'Government project providing free WiFi across Italian public spaces.',
    tech: ['React Native', 'iOS', 'Android'],
    highlights: [
      'Resolved critical iOS build failures',
      'Unblocked entire development team',
      'Government-scale application',
    ],
  },
  {
    name: 'Hiwo Platform',
    role: 'Backend Developer',
    description: 'Event professional network connecting organizers with service providers.',
    tech: ['Fastify', 'TypeScript', 'MongoDB', 'GCP'],
    highlights: [
      'Scalable API architecture',
      'GCP cloud migration',
      'Automated testing pipelines',
    ],
  },
]

const featuredProjects = projects.filter(p => p.featured)
const otherProjects = projects.filter(p => !p.featured)
</script>

<template>
  <section id="projects" class="py-24 relative bg-card/30">
    <div class="container mx-auto px-4">
      <!-- Section header -->
      <div class="section-divider mb-16">
        <span class="font-mono">04. projects.map()</span>
      </div>

      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Things I've built
          <span class="text-muted-foreground font-mono text-lg ml-2">// shipped to prod</span>
        </h2>
        <p class="text-muted-foreground mb-12">
          Not just code — systems that handle real users, real money, and real problems.
        </p>

        <!-- Featured projects -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div
            v-for="project in featuredProjects"
            :key="project.name"
            class="metric-card hover-lift group"
          >
            <!-- Header -->
            <div class="flex items-start justify-between mb-4">
              <Folder class="w-10 h-10 text-primary" />
              <div class="flex items-center gap-2">
                <Star class="w-4 h-4 text-accent" />
                <a
                  v-if="project.link"
                  :href="project.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink class="w-5 h-5" />
                </a>
              </div>
            </div>

            <!-- Title and role -->
            <h3 class="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
              {{ project.name }}
            </h3>
            <p class="text-sm text-primary font-mono mb-3">{{ project.role }}</p>

            <!-- Impact badge -->
            <div v-if="project.impact" class="mb-4">
              <span class="inline-flex items-center px-3 py-1 text-sm font-mono rounded-full bg-primary/10 text-primary border border-primary/20">
                {{ project.impact }}
              </span>
            </div>

            <!-- Description -->
            <p class="text-sm text-muted-foreground mb-4">
              {{ project.description }}
            </p>

            <!-- Highlights -->
            <ul class="space-y-1 mb-4">
              <li
                v-for="highlight in project.highlights"
                :key="highlight"
                class="text-xs text-muted-foreground flex items-start gap-2"
              >
                <span class="text-primary">→</span>
                {{ highlight }}
              </li>
            </ul>

            <!-- Tech -->
            <div class="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
              <span
                v-for="tech in project.tech"
                :key="tech"
                class="text-xs font-mono text-muted-foreground"
              >{{ tech }}</span>
            </div>
          </div>
        </div>

        <!-- Other projects -->
        <div class="mt-16">
          <h3 class="text-xl font-bold mb-6 font-mono text-muted-foreground">
            // other notable work
          </h3>
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="project in otherProjects"
              :key="project.name"
              class="p-4 border border-border rounded-lg hover:border-primary/50 transition-colors"
            >
              <div class="flex items-start justify-between mb-2">
                <h4 class="font-bold">{{ project.name }}</h4>
                <span class="text-xs text-primary font-mono">{{ project.role }}</span>
              </div>
              <p class="text-sm text-muted-foreground mb-3">{{ project.description }}</p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in project.tech.slice(0, 4)"
                  :key="tech"
                  class="text-xs font-mono text-muted-foreground"
                >{{ tech }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
