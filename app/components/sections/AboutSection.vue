<script setup lang="ts">
const skills = {
  ai: ['RAG', 'Agentic Workflows', 'LLM Integrations', 'Vector Search', 'Claude API', 'Document Pipelines', 'RAG Evaluation', 'Kafka'],
  backend: ['Node.js', 'TypeScript', 'NestJS', 'Fastify', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  frontend: ['Vue.js', 'Nuxt', 'React', 'Next.js', 'Tailwind CSS'],
  cloud: ['GCP', 'AWS', 'Kubernetes', 'Docker', 'CI/CD'],
  practices: ['Microservices', 'REST APIs', 'TDD', 'Agile/Scrum', 'fp-ts'],
}
</script>

<template>
  <section id="about" class="py-24 relative">
    <div class="container mx-auto px-4">
      <!-- Section header -->
      <div class="section-divider mb-16">
        <span class="font-mono">02. about.json</span>
      </div>

      <div class="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        <!-- Left: Text content -->
        <div class="space-y-6">
          <h2 class="text-3xl md:text-4xl font-bold">
            The unglamorous parts
            that make AI agents
            <span class="text-primary">actually work</span>
          </h2>

          <div class="space-y-4 text-muted-foreground">
            <p>
              Most AI demos die the first week they meet real data — tangled permissions,
              half-written Confluence pages, three people who each own a different folder.
              I build the <span class="text-foreground">ingestion</span>,
              <span class="text-foreground">retrieval</span> and
              <span class="text-foreground">permission layers</span> that turn a demo
              into something your team can actually use.
            </p>
            <p>
              Eight years of backend behind it. I've migrated legacy monoliths to microservices
              <span class="text-primary font-mono">(with zero downtime)</span>,
              designed auction systems that handle real money, and led teams as Technology
              Manager — and yes, I've been the one woken up at 3am when production breaks.
            </p>
            <p>
              That's why I write code differently now.
              <span class="text-accent">Boring, reliable, well-tested code.</span>
            </p>
          </div>

          <!-- Current status -->
          <div class="flex items-center gap-3 pt-4">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span class="text-sm font-mono text-muted-foreground">
              Currently @ <span class="text-foreground">TryHackMe</span> • Taking on 4-week AI sprints
            </span>
          </div>
        </div>

        <!-- Right: Skills as config -->
        <div class="terminal-window">
          <div class="terminal-header">
            <div class="terminal-dot bg-red-500" />
            <div class="terminal-dot bg-yellow-500" />
            <div class="terminal-dot bg-green-500" />
            <span class="ml-4 text-xs text-muted-foreground font-mono">skills.config.ts</span>
          </div>
          <div class="terminal-body text-sm">
            <p class="code-keyword">export const</p>
            <p class="text-foreground">skills = {</p>

            <!-- AI -->
            <div class="pl-4 mt-2">
              <p><span class="code-property">ai</span>: [</p>
              <div class="pl-4 flex flex-wrap gap-2 my-2">
                <span
                  v-for="skill in skills.ai"
                  :key="skill"
                  class="tech-tag"
                >{{ skill }}</span>
              </div>
              <p>],</p>
            </div>

            <!-- Backend -->
            <div class="pl-4 mt-2">
              <p><span class="code-property">backend</span>: [</p>
              <div class="pl-4 flex flex-wrap gap-2 my-2">
                <span
                  v-for="skill in skills.backend"
                  :key="skill"
                  class="tech-tag"
                >{{ skill }}</span>
              </div>
              <p>],</p>
            </div>

            <!-- Frontend -->
            <div class="pl-4 mt-2">
              <p><span class="code-property">frontend</span>: [</p>
              <div class="pl-4 flex flex-wrap gap-2 my-2">
                <span
                  v-for="skill in skills.frontend"
                  :key="skill"
                  class="tech-tag"
                >{{ skill }}</span>
              </div>
              <p>],</p>
            </div>

            <!-- Cloud -->
            <div class="pl-4 mt-2">
              <p><span class="code-property">cloud</span>: [</p>
              <div class="pl-4 flex flex-wrap gap-2 my-2">
                <span
                  v-for="skill in skills.cloud"
                  :key="skill"
                  class="tech-tag"
                >{{ skill }}</span>
              </div>
              <p>],</p>
            </div>

            <!-- Practices -->
            <div class="pl-4 mt-2">
              <p><span class="code-property">practices</span>: [</p>
              <div class="pl-4 flex flex-wrap gap-2 my-2">
                <span
                  v-for="skill in skills.practices"
                  :key="skill"
                  class="tech-tag"
                >{{ skill }}</span>
              </div>
              <p>]</p>
            </div>

            <p class="mt-2">}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
