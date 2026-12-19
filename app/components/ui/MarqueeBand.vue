<script setup lang="ts">
// Laufband aus Begriffen mit Dreiecks-Trennern — kubistisches Plakat-Zitat.
// Rein dekorativ (aria-hidden): die Begriffe wiederholen sich endlos.
// Animation nur mit motion-safe, bei prefers-reduced-motion steht das Band still.
defineProps<{
  items: string[]
}>()
</script>

<template>
  <div
    class="overflow-hidden border-y-2 border-ink bg-ochre py-3"
    aria-hidden="true"
  >
    <div class="flex w-max motion-safe:animate-[cubist-marquee_30s_linear_infinite]">
      <div
        v-for="copy in 2"
        :key="copy"
        class="flex shrink-0 items-center"
      >
        <span
          v-for="(item, index) in items"
          :key="`${copy}-${index}`"
          class="flex items-center"
        >
          <span class="whitespace-nowrap px-6 font-display text-sm font-bold uppercase tracking-widest text-on-accent">
            {{ item }}
          </span>
          <svg viewBox="0 0 12 12" class="h-3 w-3 shrink-0">
            <polygon points="0,0 12,6 0,12" fill="var(--color-on-accent)" />
          </svg>
        </span>
      </div>
    </div>
  </div>
</template>
