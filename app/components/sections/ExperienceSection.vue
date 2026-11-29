<script setup lang="ts">
import { Briefcase, Award, GraduationCap, MapPin, Calendar } from 'lucide-vue-next'

const experiences = [
  {
    role: 'Senior Software Engineer — AI Enablement & Growth',
    company: 'TryHackMe',
    location: 'Remote (UK / Global)',
    period: 'Mar 2026 – Present',
    current: true,
    impact: 'Internal AI Software Factories & Global Conversion Experiments',
    summary:
      'Dual mandate across AI Enablement and Growth Engineering for one of the world’s largest cybersecurity training platforms, serving millions of global learners.',
    highlights: [
      'AI Enablement: Architecting internal software factories, Model Context Protocol (MCP) toolchains, and autonomous LLM agents that accelerate engineering delivery and automate complex internal operational workflows.',
      'Growth & Monetization: Designing, shipping, and analyzing high-velocity free-to-paid conversion, paywall, and payment behavior A/B experiments across millions of active users.',
      'Driving engineering-wide AI adoption through standardized evaluation harnesses, context pipelines, and reproducible agentic tooling.',
    ],
    tech: ['TypeScript', 'AI Agents', 'Model Context Protocol (MCP)', 'LLM Evaluation', 'A/B Experimentation', 'Growth Engineering', 'Full-Stack Architecture'],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Fleequid',
    location: 'Remote (Italy / EU)',
    period: 'Mar 2025 – Mar 2026',
    current: false,
    impact: '+20–30% Conversion Rate Uplift',
    summary:
      'Led core backend and full-stack architecture for a high-value B2B commercial vehicle marketplace handling international auctions, warranty engines, and complex escrow/payment flows.',
    highlights: [
      'Architected and shipped an integrated offline sales and order workflow that increased platform conversion rates by 20–30%.',
      'Designed a multi-dimensional warranty eligibility and pricing engine alongside real-time B2B auction and payment integrations.',
      'Guided domain-driven architectural decisions across NestJS microservices, PostgreSQL, and Nuxt/Next.js applications.',
    ],
    tech: ['NestJS', 'TypeScript', 'PostgreSQL', 'Nuxt.js', 'Next.js', 'Domain-Driven Design'],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Facile.it',
    location: 'Remote (Milan, Italy)',
    period: 'Jul 2024 – Mar 2025',
    current: false,
    impact: 'Mission-Critical Insurance & Finance Systems',
    summary:
      'Engineered high-traffic insurance and financial comparison web applications and partner SaaS platforms for Italy’s leading consumer finance marketplace.',
    highlights: [
      'Built resilient, strictly-typed REST APIs and domain services in TypeScript using functional programming paradigms (fp-ts) and NestJS.',
      'Maintained rigorous quality gates through comprehensive unit, integration, and automated end-to-end test suites.',
      'Delivered responsive React and Tailwind CSS interfaces integrated with distributed backend services on GCP.',
    ],
    tech: ['TypeScript', 'fp-ts', 'NestJS', 'React', 'MongoDB', 'GCP', 'Automated Testing'],
  },
  {
    role: 'Backend Engineer & Cloud Architect',
    company: 'Wezard',
    location: 'Turin & Remote',
    period: 'Oct 2023 – Jul 2024',
    current: false,
    impact: 'Multi-Cloud Native Architecture (GCP & AWS)',
    summary:
      'Owned end-to-end backend architecture and cloud infrastructure delivery for enterprise digital products from system design through production operations.',
    highlights: [
      'Designed and deployed scalable cloud-native microservices and event-driven APIs on Google Cloud Platform and AWS.',
      'Implemented containerized CI/CD pipelines, infrastructure-as-code standards, and automated observability.',
      'Led technical discovery and architectural specification directly with client stakeholders.',
    ],
    tech: ['Node.js', 'TypeScript', 'Fastify', 'GCP', 'AWS', 'MongoDB', 'Docker'],
  },
  {
    role: 'Technology Manager',
    company: 'Rivelo',
    location: 'Alessandria, Italy',
    period: 'Jan 2022 – Oct 2023',
    current: false,
    impact: 'Zero-Downtime Migration to GCP Kubernetes',
    summary:
      'Directed technical strategy, cloud transformation, and engineering team mentorship, modernizing legacy on-premises infrastructure into a cloud-native platform.',
    highlights: [
      'Architected and executed a complete migration from on-premises systems to GCP Kubernetes (GKE) microservices and Kafka with zero production downtime.',
      'Established modern CI/CD workflows, service boundaries, and distributed telemetry across C#, PHP, and Node.js workloads.',
      'Mentored the engineering team, elevating code review standards, architectural documentation, and delivery predictability.',
    ],
    tech: ['GCP', 'Kubernetes (GKE)', 'Kafka', 'Microservices', 'C#', 'PHP', 'Technical Leadership'],
  },
  {
    role: 'Full-Stack & Mobile Software Engineer',
    company: 'Nextar • IdeaEncode • B4web',
    location: 'Alessandria, Italy & Remote',
    period: 'Jan 2019 – Jan 2023',
    current: false,
    impact: 'Developer → Technical Lead Progression',
    summary:
      'Four years of foundational full-stack web and cross-platform mobile engineering across commercial platforms and national-scale public applications.',
    highlights: [
      'Nextar (2022–2023): Resolved critical iOS/Android React Native build and deployment bottlenecks on government-scale mobile software (WiFi Italia), unblocking the engineering organization.',
      'IdeaEncode (2021–2022): Held complete technical ownership of full-stack Laravel, Vue.js, and relational database architectures.',
      'B4web (2019–2021): Progressed rapidly from junior developer to technical lead, delivering dozens of production web applications and mentoring junior engineers.',
    ],
    tech: ['React Native', 'Vue.js', 'TypeScript', 'JavaScript', 'Laravel', 'PHP', 'MySQL'],
  },
]

const credentials = [
  {
    type: 'Executive Specialization',
    icon: Award,
    title: 'AI Engineering Buildcamp: From RAG to Agents',
    institution: 'Maven • Instructed by Alexey Grigorev',
    period: 'Nov 2026',
    details:
      'Production RAG architectures, PydanticAI & OpenAI/Claude Agents SDK, custom Model Context Protocol (MCP) servers, systematic LLM evaluation harnesses, and OpenTelemetry / Grafana / Logfire observability.',
  },
  {
    type: 'Academic Foundation',
    icon: GraduationCap,
    title: 'Computer Science Studies (B.Sc. Coursework)',
    institution: 'University of Genoa (Università degli Studi di Genova)',
    period: '2019 – 2023',
    details:
      'Algorithms and data structures, distributed systems, software engineering methodology, relational databases, and computer networks — completed alongside full-time software engineering roles.',
  },
]
</script>

<template>
  <section id="experience" class="py-28 relative border-t border-border/60">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto">
        <!-- Section Eyebrow -->
        <div class="section-divider mb-12">
          <span>03 // EXECUTIVE CAREER TRACK RECORD (2019 – 2026)</span>
        </div>

        <!-- Section Heading -->
        <div class="max-w-3xl mb-16 space-y-4">
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
            Eight years shipping
            <span class="text-primary">mission-critical systems.</span>
          </h2>
          <p class="text-base sm:text-lg text-muted-foreground leading-relaxed">
            From leading zero-downtime cloud migrations and architecting high-conversion B2B marketplaces,
            to building internal AI software factories and running global growth experiments at TryHackMe.
          </p>
        </div>

        <!-- Career Timeline -->
        <div class="space-y-6">
          <div
            v-for="exp in experiences"
            :key="`${exp.company}-${exp.period}`"
            class="arch-panel p-6 sm:p-8 transition-all duration-300"
            :class="exp.current ? 'border-primary/50 ring-1 ring-primary/20' : 'hover:border-primary/30'"
          >
            <div class="grid lg:grid-cols-12 gap-6">
              <!-- Left Column: Role Metadata (4 cols) -->
              <div class="lg:col-span-4 space-y-3 lg:border-r lg:border-border/70 lg:pr-6">
                <div class="flex items-center gap-2">
                  <span
                    v-if="exp.current"
                    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/15 text-primary border border-primary/30"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    CURRENT ROLE
                  </span>
                  <span
                    v-else
                    class="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground"
                  >
                    <Calendar class="w-3.5 h-3.5 text-primary/80" />
                    {{ exp.period }}
                  </span>
                </div>

                <div>
                  <h3 class="text-xl font-bold text-foreground">
                    {{ exp.company }}
                  </h3>
                  <p class="text-sm font-semibold text-primary mt-0.5">
                    {{ exp.role }}
                  </p>
                </div>

                <div class="flex flex-col gap-1 text-xs font-mono text-muted-foreground pt-1">
                  <div v-if="exp.current" class="flex items-center gap-1.5">
                    <Calendar class="w-3.5 h-3.5 text-primary/80" />
                    <span>{{ exp.period }}</span>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <MapPin class="w-3.5 h-3.5 text-primary/80" />
                    <span>{{ exp.location }}</span>
                  </div>
                </div>

                <div v-if="exp.impact" class="pt-2">
                  <div class="inline-flex items-center px-3 py-1.5 text-xs font-mono rounded-lg bg-secondary/70 text-foreground border border-border">
                    {{ exp.impact }}
                  </div>
                </div>
              </div>

              <!-- Right Column: Impact & Technical Execution (8 cols) -->
              <div class="lg:col-span-8 flex flex-col justify-between space-y-5">
                <div class="space-y-4">
                  <p class="text-sm sm:text-base text-foreground/90 font-medium leading-relaxed">
                    {{ exp.summary }}
                  </p>

                  <ul class="space-y-2.5">
                    <li
                      v-for="highlight in exp.highlights"
                      :key="highlight"
                      class="text-xs sm:text-sm text-muted-foreground flex items-start gap-2.5 leading-relaxed"
                    >
                      <span class="text-primary font-mono mt-0.5">→</span>
                      <span>{{ highlight }}</span>
                    </li>
                  </ul>
                </div>

                <div class="flex flex-wrap gap-2 pt-4 border-t border-border/60">
                  <span
                    v-for="tech in exp.tech"
                    :key="tech"
                    class="tech-tag"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Certifications & Education Grid -->
        <div class="mt-16 pt-12 border-t border-border/60">
          <h3 class="text-xs font-mono uppercase tracking-[0.16em] text-primary mb-6">
            CERTIFICATIONS &amp; ACADEMIC CREDENTIALS
          </h3>

          <div class="grid md:grid-cols-2 gap-6">
            <div
              v-for="cred in credentials"
              :key="cred.title"
              class="arch-panel p-6 flex flex-col justify-between"
            >
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-[11px] font-mono text-primary uppercase tracking-wider">
                    {{ cred.type }}
                  </span>
                  <span class="text-xs font-mono text-muted-foreground">
                    {{ cred.period }}
                  </span>
                </div>

                <div class="flex items-start gap-3">
                  <div class="p-2 rounded-lg bg-secondary/70 border border-border shrink-0 mt-0.5">
                    <component :is="cred.icon" class="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 class="text-base font-bold text-foreground">
                      {{ cred.title }}
                    </h4>
                    <p class="text-xs font-mono text-accent mt-0.5">
                      {{ cred.institution }}
                    </p>
                  </div>
                </div>

                <p class="text-xs text-muted-foreground leading-relaxed pt-1">
                  {{ cred.details }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
