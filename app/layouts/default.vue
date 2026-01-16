<script setup lang="ts">
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <LayoutTheNavbar />
    <main class="flex-1">
      <slot />
    </main>
    <LayoutTheFooter />
  </div>
</template>
