<script setup lang="ts">
import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()

const socialLinks = [
  { name: 'Email', href: 'mailto:g.taschina@georgetaschina.com', icon: Mail, label: 'g.taschina@georgetaschina.com' },
  { name: 'Phone', href: 'tel:+393661056834', icon: Phone, label: '+39 366 105 6834' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/george-taschina/', icon: Linkedin, label: 'LinkedIn' },
  { name: 'GitHub', href: 'https://github.com/george-taschina', icon: Github, label: 'GitHub' },
]
</script>

<template>
  <footer class="py-14 border-t border-border bg-card/30">
    <div class="container mx-auto px-4">
      <div class="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <!-- Brand & Positioning -->
        <div class="space-y-2">
          <div class="flex items-center gap-2.5">
            <div class="w-6 h-6 rounded bg-secondary border border-border flex items-center justify-center">
              <span class="font-mono text-[10px] font-semibold text-primary">GT</span>
            </div>
            <span class="text-sm font-semibold text-foreground">
              George Cosmin Taschina
            </span>
          </div>
          <p class="text-xs text-muted-foreground max-w-md">
            Senior AI &amp; Software Engineer — Production AI Agents, Hybrid RAG Systems, MCP Architectures &amp; Conversion Engineering.
          </p>
          <p class="text-xs font-mono text-muted-foreground flex items-center gap-1.5 pt-1">
            <MapPin class="w-3.5 h-3.5 text-primary" />
            <span>Alessandria (Piedmont), Italy • Remote across EU / UK / US</span>
          </p>
        </div>

        <!-- Links & Coordinates -->
        <div class="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-4">
          <div class="flex flex-wrap items-center gap-3">
            <a
              v-for="link in socialLinks"
              :key="link.name"
              :href="link.href"
              :target="link.name === 'LinkedIn' || link.name === 'GitHub' ? '_blank' : undefined"
              :rel="link.name === 'LinkedIn' || link.name === 'GitHub' ? 'noopener noreferrer' : undefined"
              class="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-muted-foreground bg-secondary/40 border border-border rounded-md hover:border-primary/50 hover:text-foreground transition-colors"
              :aria-label="link.name"
            >
              <component :is="link.icon" class="w-3.5 h-3.5 text-primary" />
              <span>{{ link.label }}</span>
            </a>
          </div>

          <p class="text-xs text-muted-foreground font-mono">
            &copy; {{ currentYear }} George Cosmin Taschina. Engineered with Nuxt &amp; TypeScript.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
