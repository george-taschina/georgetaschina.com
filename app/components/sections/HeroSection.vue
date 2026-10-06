<script setup lang="ts">
import { Github, Linkedin, Mail, Terminal, ArrowDown } from 'lucide-vue-next'

const typedText = ref('')
const showCursor = ref(true)

const fullText = 'george.execute()'

onMounted(() => {
  setTimeout(() => {
    typeText()
  }, 300)
})

async function typeText() {
  for (let i = 0; i <= fullText.length; i++) {
    typedText.value = fullText.slice(0, i)
    await new Promise(resolve => setTimeout(resolve, 80))
  }
}

const stats = [
  { value: '8+', label: 'Years', description: 'Backend & Cloud' },
  { value: '30%', label: 'Conversion Increase', description: 'At Fleequid' },
  { value: '0', label: 'Downtime', description: 'Cloud Migration' },
]

const socialLinks = [
  { name: 'Email', href: 'mailto:g.taschina@georgetaschina.com', icon: Mail },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/george-taschina/', icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com/george-taschina', icon: Github },
]
</script>

<template>
  <section id="home" class="min-h-screen flex flex-col justify-center relative overflow-hidden py-20">
    <!-- Subtle grid background -->
    <div class="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

    <!-- Noise overlay -->
    <div class="noise" />

    <div class="container mx-auto px-4 relative z-10">
      <Transition
        appear
        enter-active-class="transition-all duration-700 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
      >
        <div class="max-w-5xl mx-auto">
          <!-- Terminal window -->
          <div class="terminal-window mb-12">
            <div class="terminal-header">
              <div class="terminal-dot bg-red-500" />
              <div class="terminal-dot bg-yellow-500" />
              <div class="terminal-dot bg-green-500" />
              <span class="ml-4 text-xs text-muted-foreground font-mono">~/george-taschina</span>
            </div>
            <div class="terminal-body">
              <div class="flex items-center gap-2 mb-4">
                <span class="text-muted-foreground">$</span>
                <span class="text-foreground font-mono">{{ typedText }}</span>
                <span class="cursor" />
              </div>
              <div class="space-y-1 text-muted-foreground">
                <p><span class="code-comment">// Initializing...</span></p>
                <p><span class="code-keyword">const</span> <span class="text-foreground">engineer</span> = {</p>
                <p class="pl-4"><span class="code-property">name</span>: <span class="code-string">"George Cosmin Taschina"</span>,</p>
                <p class="pl-4"><span class="code-property">role</span>: <span class="code-string">"Senior Software Engineer"</span>,</p>
                <p class="pl-4"><span class="code-property">focus</span>: [<span class="code-string">"AI Agents"</span>, <span class="code-string">"RAG"</span>, <span class="code-string">"Backend"</span>],</p>
                <p class="pl-4"><span class="code-property">status</span>: <span class="code-string">"Taking on 4-week sprints"</span></p>
                <p>};</p>
              </div>
            </div>
          </div>

          <!-- Main content -->
          <div class="space-y-8">
            <!-- Headline -->
            <div class="space-y-4">
              <p class="text-primary font-mono text-sm tracking-wider">
                <span class="text-muted-foreground">&gt;</span> Senior Engineer — AI Agents &amp; RAG
              </p>
              <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1]">
                Internal AI that
                answers from
                <span class="text-primary glow-text">your own docs</span>
                <br />
                — live in
                <span class="text-accent">4 weeks</span>
              </h1>
              <p class="text-lg md:text-xl text-muted-foreground max-w-2xl">
                RAG systems and agentic workflows for teams drowning in Confluence, Drive and
                support tickets — built by an engineer with 8 years of backend in production,
                so it survives contact with real data.
              </p>
            </div>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-4 md:gap-6 py-8 border-y border-border">
              <div v-for="stat in stats" :key="stat.label" class="text-center md:text-left">
                <div class="text-3xl md:text-4xl font-bold text-primary font-mono">{{ stat.value }}</div>
                <div class="text-sm text-foreground font-medium">{{ stat.label }}</div>
                <div class="text-xs text-muted-foreground">{{ stat.description }}</div>
              </div>
            </div>

            <!-- CTA and socials -->
            <div class="flex flex-col sm:flex-row items-start gap-6">
              <a
                href="#services"
                class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors"
              >
                <Terminal class="w-4 h-4" />
                See the sprint
              </a>

              <a
                href="#projects"
                class="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded hover:border-primary hover:text-primary transition-colors"
              >
                Past work
              </a>

              <div class="flex items-center gap-4">
                <span class="text-muted-foreground text-sm font-mono">// connect</span>
                <div class="flex items-center gap-2">
                  <a
                    v-for="link in socialLinks"
                    :key="link.name"
                    :href="link.href"
                    :target="link.name !== 'Email' ? '_blank' : undefined"
                    :rel="link.name !== 'Email' ? 'noopener noreferrer' : undefined"
                    class="p-2 border border-border rounded hover:border-primary hover:text-primary transition-colors"
                    :aria-label="link.name"
                  >
                    <component :is="link.icon" class="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Scroll indicator -->
    <a
      href="#about"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors"
      aria-label="Scroll down"
    >
      <ArrowDown class="w-6 h-6 animate-bounce" />
    </a>
  </section>
</template>
