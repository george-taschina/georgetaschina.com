<script setup lang="ts">
import { Mail, Send, MapPin, Phone } from 'lucide-vue-next'
</script>

<template>
  <section id="contact" class="py-24 relative">
    <div class="container mx-auto px-4">
      <!-- Section header -->
      <div class="section-divider mb-16">
        <span class="font-mono">04. contact()</span>
      </div>

      <div class="max-w-2xl mx-auto text-center">
        <h2 class="text-3xl md:text-5xl font-bold mb-6">
          Let's build something
          <span class="text-primary glow-text">together</span>
        </h2>

        <p class="text-muted-foreground text-lg mb-8">
          I'm currently open to new opportunities. Whether you have a project in mind,
          need a senior engineer for your team, or just want to chat about backend architecture —
          my inbox is always open.
        </p>

        <!-- Terminal-style contact info -->
        <div class="terminal-window text-left mb-8 max-w-md mx-auto">
          <div class="terminal-header">
            <div class="terminal-dot bg-red-500" />
            <div class="terminal-dot bg-yellow-500" />
            <div class="terminal-dot bg-green-500" />
            <span class="ml-4 text-xs text-muted-foreground font-mono">contact.sh</span>
          </div>
          <div class="terminal-body space-y-2 text-sm">
            <p><span class="text-muted-foreground">$</span> <span class="code-function">echo</span> <span class="code-string">$EMAIL</span></p>
            <p class="text-primary pl-2">g.taschina@georgetaschina.com</p>
            <p><span class="text-muted-foreground">$</span> <span class="code-function">echo</span> <span class="code-string">$PHONE</span></p>
            <p class="text-primary pl-2">+39 327 392 0566</p>
            <p><span class="text-muted-foreground">$</span> <span class="code-function">echo</span> <span class="code-string">$LOCATION</span></p>
            <p class="text-primary pl-2">Italy (Remote-friendly)</p>
          </div>
        </div>

        <!-- CTA -->
        <a
          href="mailto:g.taschina@georgetaschina.com"
          class="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded hover:bg-primary/90 transition-colors group"
        >
          <Mail class="w-5 h-5" />
          Say Hello
          <Send class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>

        <p class="mt-6 text-sm text-muted-foreground font-mono">
          // response time: usually &lt; 24h
        </p>
      </div>
    </div>
  </section>
</template>
