<script setup lang="ts">
import { Menu, X, Terminal } from 'lucide-vue-next'

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navLinks = [
  { name: '01. Services', href: '#services' },
  { name: '02. About', href: '#about' },
  { name: '03. Experience', href: '#experience' },
  { name: '04. Projects', href: '#projects' },
  { name: '05. Contact', href: '#contact' },
]

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-border' : 'bg-transparent'"
  >
    <div class="container mx-auto px-4 h-16 flex items-center justify-between">
      <!-- Logo -->
      <a href="#home" class="flex items-center gap-2 font-mono text-sm">
        <Terminal class="w-5 h-5 text-primary" />
        <span class="text-foreground">george</span>
        <span class="text-primary">.dev</span>
      </a>

      <!-- Desktop Navigation -->
      <div class="hidden lg:flex items-center gap-6">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          class="text-sm font-mono text-muted-foreground hover:text-primary transition-colors"
        >
          {{ link.name }}
        </a>
        <a
          href="mailto:g.taschina@georgetaschina.com?subject=20-minute%20AI%20sprint%20call"
          class="px-4 py-2 text-sm font-mono border border-primary text-primary rounded hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Book a call
        </a>
      </div>

      <!-- Mobile Menu Button -->
      <button
        class="lg:hidden p-2 text-foreground"
        @click="toggleMenu"
        aria-label="Toggle menu"
      >
        <Menu v-if="!isMenuOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
    </div>

    <!-- Mobile Navigation -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMenuOpen"
        class="lg:hidden bg-card border-b border-border"
      >
        <div class="flex flex-col p-4 gap-4">
          <a
            v-for="link in navLinks"
            :key="link.name"
            :href="link.href"
            class="font-mono text-sm text-muted-foreground hover:text-primary transition-colors py-2"
            @click="closeMenu"
          >
            {{ link.name }}
          </a>
          <a
            href="mailto:g.taschina@georgetaschina.com?subject=20-minute%20AI%20sprint%20call"
            class="px-4 py-3 text-sm font-mono border border-primary text-primary rounded text-center hover:bg-primary hover:text-primary-foreground transition-colors"
            @click="closeMenu"
          >
            Book a call
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>
