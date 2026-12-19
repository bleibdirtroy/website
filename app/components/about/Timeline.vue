<script setup lang="ts">
import type { TimelineEntry } from '~/composables/useSiteContent'

defineProps<{
  entries: TimelineEntry[]
}>()
</script>

<template>
  <div class="relative ml-3">
    <!-- Zickzack-Verbindungslinie, waechst beim Sichtbarwerden -->
    <div data-reveal-line class="line-zigzag absolute bottom-0 left-0 top-0 w-[3px] opacity-40" aria-hidden="true" />

    <ol class="space-y-10 pl-8">
      <li
        v-for="(entry, index) in entries"
        :key="index"
        data-reveal
        class="relative"
      >
        <!-- Rauten-Station statt rundem Punkt -->
        <span
          class="absolute -left-[38px] top-1 h-4 w-4 rotate-45 border-2 border-ink bg-ochre"
          aria-hidden="true"
        />
        <p class="inline-block -rotate-1 border-2 border-ink bg-ink px-2 py-0.5 font-display text-xs font-bold uppercase tracking-wider text-paper">
          {{ entry.period }}
        </p>
        <h3 class="mt-2 font-display text-lg font-bold uppercase tracking-tight">{{ entry.title }}</h3>
        <p class="mt-2 text-muted">{{ entry.text }}</p>
      </li>
    </ol>
  </div>
</template>
