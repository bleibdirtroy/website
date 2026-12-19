<script setup lang="ts">
import type { TimelineEntry } from '~/composables/useSiteContent'

defineProps<{
  entries: TimelineEntry[]
}>()
</script>

<template>
  <div class="relative ml-3">
    <!-- Verbindungslinie, waechst beim Sichtbarwerden (scale-y per Tailwind) -->
    <div data-reveal-line class="absolute bottom-0 left-0 top-0 w-0.5 bg-primary/40" aria-hidden="true" />

    <ol class="space-y-10 pl-8">
      <li
        v-for="(entry, index) in entries"
        :key="index"
        data-reveal
        class="relative"
      >
        <span
          class="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-2 border-primary bg-default"
          aria-hidden="true"
        />
        <p class="text-sm font-medium text-primary">{{ entry.period }}</p>
        <h3 class="mt-1 text-lg font-semibold">{{ entry.title }}</h3>
        <p class="mt-2 text-muted">{{ entry.text }}</p>
      </li>
    </ol>
  </div>
</template>
