<script setup lang="ts">
import { Github, Linkedin, Mail, Terminal } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()

const socialLinks = [
  { name: 'Email', href: 'mailto:g.taschina@georgetaschina.com', icon: Mail },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/george-taschina/', icon: Linkedin },
  { name: 'GitHub', href: 'https://github.com/george-taschina', icon: Github },
]
</script>

<template>
  <footer class="py-12 border-t border-border">
    <div class="container mx-auto px-4">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6">
        <!-- Logo -->
        <div class="flex items-center gap-2 font-mono text-sm">
          <Terminal class="w-4 h-4 text-primary" />
          <span class="text-muted-foreground">george.dev</span>
        </div>

        <!-- Socials -->
        <div class="flex items-center gap-4">
          <a
            v-for="link in socialLinks"
            :key="link.name"
            :href="link.href"
            :target="link.name !== 'Email' ? '_blank' : undefined"
            :rel="link.name !== 'Email' ? 'noopener noreferrer' : undefined"
            class="p-2 text-muted-foreground hover:text-primary transition-colors"
            :aria-label="link.name"
          >
            <component :is="link.icon" class="w-5 h-5" />
          </a>
        </div>

        <!-- Copyright -->
        <p class="text-sm text-muted-foreground font-mono">
          {{ currentYear }} // Built with Nuxt & caffeine
        </p>
      </div>
    </div>
  </footer>
</template>
