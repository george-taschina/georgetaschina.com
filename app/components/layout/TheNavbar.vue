<script setup lang="ts">
import { Menu, X, ArrowUpRight } from 'lucide-vue-next'

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { index: '01', name: 'Advisory & Sprints', href: '#services' },
  { index: '02', name: 'Architecture & Stack', href: '#about' },
  { index: '03', name: 'Experience', href: '#experience' },
  { index: '04', name: 'Case Studies', href: '#projects' },
  { index: '05', name: 'Contact', href: '#contact' },
]

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

function handleScroll() {
  isScrolled.value = window.scrollY > 32
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-border/80' : 'bg-transparent'"
  >
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <!-- Executive Brand Signature -->
      <a href="#home" class="flex items-center gap-3 group">
        <div class="w-8 h-8 rounded-lg bg-secondary border border-border group-hover:border-primary/60 flex items-center justify-center transition-colors">
          <span class="font-mono text-xs font-semibold text-primary tracking-tighter">GT</span>
        </div>
        <div class="flex flex-col">
          <span class="text-sm font-semibold tracking-tight text-foreground leading-none">
            George Cosmin Taschina
          </span>
          <span class="text-[11px] font-mono text-muted-foreground mt-1 leading-none">
            Senior AI &amp; Software Engineer
          </span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          class="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
        >
          <span class="font-mono text-[10px] text-primary/80">{{ link.index }}</span>
          <span>{{ link.name }}</span>
        </a>

        <div class="h-4 w-px bg-border" />

        <a
          href="mailto:g.taschina@georgetaschina.com?subject=Executive%20AI%20Architecture%20%2F%20Sprint%20Discovery"
          class="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          <span>Schedule Discovery</span>
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        class="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
        @click="toggleMenu"
        aria-label="Toggle navigation menu"
      >
        <Menu v-if="!isMenuOpen" class="w-5 h-5" />
        <X v-else class="w-5 h-5" />
      </button>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMenuOpen"
        class="lg:hidden bg-card/95 backdrop-blur-lg border-b border-border"
      >
        <div class="container mx-auto px-4 py-5 flex flex-col gap-3">
          <a
            v-for="link in navLinks"
            :key="link.name"
            :href="link.href"
            class="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors py-2 border-b border-border/50 last:border-b-0"
            @click="closeMenu"
          >
            <span class="font-mono text-xs text-primary">{{ link.index }}</span>
            <span class="font-medium">{{ link.name }}</span>
          </a>
          <a
            href="mailto:g.taschina@georgetaschina.com?subject=Executive%20AI%20Architecture%20%2F%20Sprint%20Discovery"
            class="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-mono font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            @click="closeMenu"
          >
            <span>Schedule Discovery Call</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
