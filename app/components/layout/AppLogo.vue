<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath({ name: 'index' })"
    class="group flex items-center gap-3"
  >
    <span
      class="flex h-9 w-9 -rotate-3 items-center justify-center border-2 border-ink bg-ochre font-display text-sm font-bold text-on-accent shadow-hard-sm transition-transform duration-200 group-hover:rotate-0"
      aria-hidden="true"
    >AG</span>
    <span class="font-display text-lg font-bold uppercase tracking-tight">
      Adrian Germeck
    </span>
  </NuxtLink>
</template>
