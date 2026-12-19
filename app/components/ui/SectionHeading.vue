<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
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
      <h1 class="font-display text-3xl font-bold uppercase leading-none tracking-tight sm:text-4xl [text-shadow:5px_5px_0_var(--color-ochre)]">
        {{ title }}
      </h1>
    </div>
    <p v-if="description" class="mt-3 text-lg text-muted">{{ description }}</p>
  </div>
</template>
