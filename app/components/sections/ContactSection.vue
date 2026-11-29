<script setup lang="ts">
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Building2,
} from 'lucide-vue-next'

const directChannels = [
  {
    label: 'Direct Email',
    value: 'g.taschina@georgetaschina.com',
    href: 'mailto:g.taschina@georgetaschina.com?subject=Executive%20AI%20Architecture%20%2F%20Sprint%20Discovery',
    icon: Mail,
    external: false,
  },
  {
    label: 'Phone & WhatsApp',
    value: '+39 366 105 6834',
    href: 'tel:+393661056834',
    icon: Phone,
    external: false,
  },
  {
    label: 'Base & Availability',
    value: 'Alessandria (Piedmont), Italy • Remote (EU / UK / US)',
    href: null,
    icon: MapPin,
    external: false,
  },
  {
    label: 'LinkedIn Profile',
    value: 'linkedin.com/in/george-taschina',
    href: 'https://www.linkedin.com/in/george-taschina/',
    icon: Linkedin,
    external: true,
  },
  {
    label: 'GitHub Architecture',
    value: 'github.com/george-taschina',
    href: 'https://github.com/george-taschina',
    icon: Github,
    external: true,
  },
]
</script>

<template>
  <section id="contact" class="py-28 relative border-t border-border/60">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto">
        <!-- Section Eyebrow -->
        <div class="section-divider mb-12">
          <span>05 // EXECUTIVE DISCOVERY &amp; DIRECT CONTACT</span>
        </div>

        <div class="grid lg:grid-cols-12 gap-12 items-start">
          <!-- Left Column: Engagement Proposition (7 cols) -->
          <div class="lg:col-span-7 space-y-6">
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
              Twenty minutes to evaluate your architecture —
              <span class="text-primary">and a direct technical answer.</span>
            </h2>

            <p class="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Whether you need a fixed-scope 4-week sprint to ship an internal RAG or MCP agent system,
              technical advisory on AI enablement and developer velocity, or a tailored B2B automation project
              in Piedmont / Italy (<span class="text-foreground font-medium">AI Sartoriale &amp; Voucher Digitalizzazione PMI</span>),
              let’s review your system constraints directly.
            </p>

            <!-- Guarantees Grid -->
            <div class="grid sm:grid-cols-2 gap-4 pt-2">
              <div class="p-4 rounded-xl bg-card/70 border border-border flex items-start gap-3">
                <ShieldCheck class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div class="text-sm font-bold text-foreground">Direct Principal Execution</div>
                  <p class="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Every architecture decision, retrieval pipeline, and evaluation harness is engineered directly by me.
                  </p>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-card/70 border border-border flex items-start gap-3">
                <Building2 class="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div class="text-sm font-bold text-foreground">EU / UK / US &amp; Italian B2B Ready</div>
                  <p class="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Fluent in English and Italian. Structured for both international tech teams and Italian SME grants.
                  </p>
                </div>
              </div>
            </div>

            <!-- Primary CTA Buttons -->
            <div class="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="mailto:g.taschina@georgetaschina.com?subject=20-Minute%20AI%20Architecture%20%2F%20Sprint%20Discovery%20Call"
                class="inline-flex items-center gap-2.5 px-7 py-4 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/15"
              >
                <Mail class="w-4 h-4" />
                <span>Schedule 20-Min Discovery Call</span>
                <ArrowUpRight class="w-4 h-4" />
              </a>

              <a
                href="tel:+393661056834"
                class="inline-flex items-center gap-2 px-6 py-4 bg-card border border-border text-foreground text-sm font-mono rounded-lg hover:border-primary/50 hover:text-primary transition-colors"
              >
                <Phone class="w-4 h-4 text-primary" />
                <span>+39 366 105 6834</span>
              </a>
            </div>

            <div class="flex items-center gap-2 text-xs font-mono text-muted-foreground pt-1">
              <Clock class="w-3.5 h-3.5 text-primary" />
              <span>Typical response time: under 24 hours (CET / Europe-Rome timezone)</span>
            </div>
          </div>

          <!-- Right Column: Direct Contact Coordinates Card (5 cols) -->
          <div class="lg:col-span-5">
            <div class="arch-panel">
              <div class="arch-panel-header">
                <span class="font-mono text-xs font-semibold text-foreground uppercase tracking-wider">
                  DIRECT COORDINATES
                </span>
                <span class="inline-flex items-center gap-1.5 text-[11px] font-mono text-primary">
                  <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Available for Q4 2026 / Q1 2027
                </span>
              </div>

              <div class="p-6 divide-y divide-border/70">
                <div
                  v-for="item in directChannels"
                  :key="item.label"
                  class="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                >
                  <div class="p-2 rounded-lg bg-secondary/70 border border-border shrink-0 mt-0.5">
                    <component :is="item.icon" class="w-4 h-4 text-primary" />
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      {{ item.label }}
                    </div>
                    <a
                      v-if="item.href"
                      :href="item.href"
                      :target="item.external ? '_blank' : undefined"
                      :rel="item.external ? 'noopener noreferrer' : undefined"
                      class="text-sm font-mono font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1 break-all mt-0.5"
                    >
                      <span>{{ item.value }}</span>
                      <ArrowUpRight v-if="item.external" class="w-3.5 h-3.5 text-primary shrink-0" />
                    </a>
                    <div
                      v-else
                      class="text-sm font-mono font-medium text-foreground mt-0.5"
                    >
                      {{ item.value }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
