<script setup lang="ts">
// Handgezeichneter Bleistift-Pfeil als SVG. Geschwungene, unregelmaessige
// Linie mit Pfeilspitze — wie mit dem Bleistift auf Papier gezeichnet.
// Varianten: curved (geschwungen), straight (leicht gewellt), hook (Haken).
const {
  variant = 'curved',
  tone = 'ink',
  flipX = false,
  flipY = false,
} = defineProps<{
  variant?: 'curved' | 'straight' | 'hook' | 'circle'
  tone?: 'ink' | 'ochre' | 'terracotta' | 'cubist'
  flipX?: boolean
  flipY?: boolean
}>()

const strokeColor = computed(() => `var(--color-${tone})`)

const transform = computed(() => {
  const parts: string[] = []
  if (flipX) parts.push('scaleX(-1)')
  if (flipY) parts.push('scaleY(-1)')
  return parts.length ? parts.join(' ') : undefined
})
</script>

<template>
  <svg
    viewBox="0 0 100 60"
    fill="none"
    aria-hidden="true"
    class="doodle-decor pointer-events-none"
    :style="transform ? { transform } : undefined"
  >
    <!-- Geschwungener Pfeil (Standard) -->
    <template v-if="variant === 'curved'">
      <path
        d="M5,50 Q30,10 70,25 T95,15"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M85,8 L95,15 L88,25"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </template>

    <!-- Leicht gewellter gerader Pfeil -->
    <template v-else-if="variant === 'straight'">
      <path
        d="M5,30 Q25,28 45,30 T85,30"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M75,22 L88,30 L75,38"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </template>

    <!-- Haken-Pfeil (nach unten dann zur Seite) -->
    <template v-else-if="variant === 'hook'">
      <path
        d="M20,5 Q18,30 30,45 T70,50"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M60,42 L72,50 L62,58"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </template>

    <!-- Eingekreister Pfeil (U-turn) -->
    <template v-else-if="variant === 'circle'">
      <path
        d="M80,10 Q30,5 15,30 T40,55 Q70,58 85,40"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M75,35 L88,38 L82,50"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        fill="none"
      />
    </template>
  </svg>
</template>
