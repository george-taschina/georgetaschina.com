<script setup lang="ts">
import { GitCommit, ExternalLink } from 'lucide-vue-next'

const experiences = [
  {
    // TODO: add the stack you actually touch at TryHackMe — left empty rather
    // than guessed.
    hash: '9b1e5f2',
    role: 'Senior Software Engineer',
    company: 'TryHackMe',
    location: 'Remote',
    period: '2025 - Present',
    type: 'current',
    impact: 'Experiments & AI tooling',
    description: 'Senior engineer building a cybersecurity learning platform',
    highlights: [
      'Running paywall experiments end-to-end: hypothesis, rollout, measurement',
      'Driving AI adoption across the engineering team — tooling and workflows developers actually use',
      'Automating recurring engineering workflows to remove manual toil',
      'Collaborating daily with an international, remote-first team across time zones',
    ],
    tech: [],
  },
  {
    hash: 'a7f3d2e',
    role: 'Senior Software Engineer',
    company: 'Fleequid',
    location: 'Remote',
    period: 'Mar 2025 - 2026',
    type: 'feat',
    impact: '+30% conversion rate',
    description: 'Architecting backend solutions for B2B commercial vehicle marketplace',
    highlights: [
      'Designed and launched new sales channel increasing conversions by 30%',
      'Lead architectural decisions in Agile environment',
      'Built complex auction systems and payment integrations',
    ],
    tech: ['NestJS', 'TypeScript', 'PostgreSQL', 'Nuxt.js'],
  },
  {
    hash: 'b9c4e1a',
    role: 'Full Stack Developer',
    company: 'Facile.it',
    location: 'Remote',
    period: 'Jul 2024 - Mar 2025',
    type: 'feat',
    impact: 'Functional programming mastery',
    description: 'Building scalable REST APIs with TypeScript and fp-ts',
    highlights: [
      'Designed REST APIs using functional programming with fp-ts',
      'Implemented comprehensive testing (unit, integration, E2E)',
      'NestJS backend + React/Tailwind frontend',
    ],
    tech: ['NestJS', 'fp-ts', 'React', 'TypeScript', 'MongoDB'],
  },
  {
    hash: 'c2d8f3b',
    role: 'Backend Developer & Cloud Architect',
    company: 'Wezard',
    location: 'Turin & Remote',
    period: 'Oct 2023 - Jul 2024',
    type: 'feat',
    impact: 'Cloud-native solutions',
    description: 'Architecting RESTful APIs and cloud infrastructure',
    highlights: [
      'Designed cloud-native solutions on GCP and AWS',
      'Owned complete project lifecycle from requirements to deployment',
      'Implemented infrastructure as code and automated pipelines',
    ],
    tech: ['Node.js', 'TypeScript', 'GCP', 'AWS', 'MongoDB'],
  },
  {
    hash: 'd5e9a4c',
    role: 'Technology Manager',
    company: 'Rivelo',
    location: 'Alessandria, Italy',
    period: 'Jan 2022 - Oct 2023',
    type: 'refactor',
    impact: 'Zero-downtime migration',
    description: 'Led complete cloud migration to GCP Kubernetes microservices',
    highlights: [
      'Migrated on-premises to GCP Kubernetes with zero downtime',
      'Designed scalable cloud-native architecture',
      'Mentored development team and drove technical innovation',
    ],
    tech: ['GCP', 'Kubernetes', 'Microservices', 'C#', 'Kafka'],
  },
  {
    hash: 'e1f7b5d',
    role: 'React Native Engineer',
    company: 'Nextar',
    location: 'Remote',
    period: 'Jul 2022 - Jan 2023',
    type: 'fix',
    impact: 'Unblocked entire team',
    description: 'Resolved critical build issues blocking mobile deployment',
    highlights: [
      'Fixed critical build configuration blocking entire development team',
      'Diagnosed complex build errors under tight deadlines',
      'Implemented new features exceeding client expectations',
    ],
    tech: ['React Native', 'iOS', 'Build Systems'],
  },
  {
    hash: 'f3a2c6e',
    role: 'Full Stack Developer',
    company: 'IdeaEncode',
    location: 'Remote',
    period: 'Apr 2021 - Jan 2022',
    type: 'feat',
    description: 'Full ownership of Laravel/Vue.js solutions',
    highlights: [
      'Developed full-stack solutions with complete ownership',
      'Designed database schemas and ORM patterns',
      'Architected on-premises software systems',
    ],
    tech: ['Laravel', 'Vue.js', 'MySQL', 'PHP'],
  },
  {
    hash: 'g7d4e8f',
    role: 'Full Stack Developer',
    company: 'B4web',
    location: 'Alessandria, Italy',
    period: 'Jan 2019 - Apr 2021',
    type: 'init',
    impact: 'Junior → Senior',
    description: 'Growth from junior to senior developer',
    highlights: [
      'Progressed from junior to senior developer',
      'Delivered multiple web applications',
      'Took on project management and mentoring responsibilities',
    ],
    tech: ['PHP', 'Laravel', 'JavaScript', 'MySQL'],
  },
]

const getCommitTypeColor = (type: string) => {
  switch (type) {
    case 'current': return 'text-primary'
    case 'feat': return 'text-green-400'
    case 'fix': return 'text-yellow-400'
    case 'refactor': return 'text-blue-400'
    case 'init': return 'text-purple-400'
    default: return 'text-muted-foreground'
  }
}
</script>

<template>
  <section id="experience" class="py-24 relative">
    <div class="container mx-auto px-4">
      <!-- Section header -->
      <div class="section-divider mb-16">
        <span class="font-mono">03. git log --oneline</span>
      </div>

      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Experience
          <span class="text-muted-foreground font-mono text-lg ml-2">// career.commits</span>
        </h2>
        <p class="text-muted-foreground mb-12">
          <span class="font-mono text-primary">8+ years</span> of shipping code that matters.
          Here's the changelog.
        </p>

        <!-- Timeline -->
        <div class="space-y-1">
          <div
            v-for="(exp, index) in experiences"
            :key="exp.hash"
            class="group"
          >
            <!-- Git log style header -->
            <div
              class="flex items-start gap-4 p-4 rounded-lg hover:bg-card transition-colors cursor-pointer"
              @click="exp.expanded = !exp.expanded"
            >
              <!-- Commit icon -->
              <div class="flex-shrink-0 mt-1">
                <GitCommit class="w-5 h-5 text-muted-foreground" />
              </div>

              <!-- Commit info -->
              <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <span class="font-mono text-sm text-accent">{{ exp.hash }}</span>
                  <span :class="['font-mono text-sm', getCommitTypeColor(exp.type)]">
                    ({{ exp.type }})
                  </span>
                  <span class="text-foreground font-medium">{{ exp.role }}</span>
                </div>

                <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span class="text-primary font-medium">{{ exp.company }}</span>
                  <span class="text-muted-foreground">{{ exp.location }}</span>
                  <span class="text-muted-foreground font-mono text-xs">{{ exp.period }}</span>
                </div>

                <!-- Impact badge -->
                <div v-if="exp.impact" class="mt-2">
                  <span class="inline-flex items-center px-2 py-1 text-xs font-mono rounded bg-primary/10 text-primary border border-primary/20">
                    {{ exp.impact }}
                  </span>
                </div>

                <!-- Description -->
                <p class="text-sm text-muted-foreground mt-2">
                  {{ exp.description }}
                </p>

                <!-- Highlights -->
                <ul class="mt-3 space-y-1">
                  <li
                    v-for="highlight in exp.highlights"
                    :key="highlight"
                    class="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span class="text-primary mt-1">-</span>
                    <span>{{ highlight }}</span>
                  </li>
                </ul>

                <!-- Tech tags -->
                <div class="flex flex-wrap gap-2 mt-3">
                  <span
                    v-for="tech in exp.tech"
                    :key="tech"
                    class="tech-tag"
                  >{{ tech }}</span>
                </div>
              </div>
            </div>

            <!-- Connector line -->
            <div
              v-if="index < experiences.length - 1"
              class="ml-6 h-4 border-l-2 border-dashed border-border"
            />
          </div>
        </div>

        <!-- Education note -->
        <div class="mt-12 p-4 border border-dashed border-border rounded-lg">
          <p class="font-mono text-sm text-muted-foreground">
            <span class="text-primary">// education:</span>
            B.Sc. Computer Science @ University of Genoa (2019-2023)
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
