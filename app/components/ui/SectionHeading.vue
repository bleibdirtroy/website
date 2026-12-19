<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  description?: string
  // Ueberschriften-Ebene: h2 fuer Abschnitte (Default), h1 fuer Seitentitel.
  // Hintergrund: Die Startseite hat bereits ein h1 im Hero; SectionHeadings
  // duerfen dort keine weiteren h1 erzeugen (Semantik/SEO/A11y).
  as?: 'h1' | 'h2'
}>(), {
  as: 'h2',
  description: undefined,
})
</script>

<template>
  <div class="mb-10 max-w-2xl">
    <div class="flex items-center gap-3">
      <svg
        viewBox="0 0 24 24"
        class="h-7 w-7 shrink-0 -rotate-6"
        aria-hidden="true"
      >
        <polygon
          points="2,22 12,2 22,22"
          fill="var(--color-ochre)"
          stroke="var(--color-ink)"
          stroke-width="2.5"
        />
      </svg>
      <component :is="as" class="font-display text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl sm:[text-shadow:8px_8px_0_var(--color-ochre)]">
        {{ title }}
      </component>
    </div>
    <p v-if="description" class="mt-3 text-lg text-muted">{{ description }}</p>
  </div>
</template>
