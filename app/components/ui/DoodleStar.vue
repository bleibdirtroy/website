<script setup lang="ts">
// Handgezeichneter Bleistift-Stern / Kritzelsterne als Deko.
// Varianten: star (5-zackig), asterisk (Sternchen), sparkle (Funkeln), burst (Ausbruch).
// Rein dekorativ (aria-hidden).
const {
  variant = 'star',
  tone = 'ochre',
} = defineProps<{
  variant?: 'star' | 'asterisk' | 'sparkle' | 'burst'
  tone?: 'ink' | 'ochre' | 'terracotta' | 'cubist' | 'olive'
}>()

const strokeColor = computed(() => `var(--color-${tone})`)
const fillColor = computed(() => `var(--color-${tone})`)
</script>

<template>
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    class="doodle-decor pointer-events-none"
  >
    <!-- 5-zackiger Stern, handgezeichnet -->
    <path
      v-if="variant === 'star'"
      d="M20,3 L24,14 L36,14 L27,22 L30,34 L20,27 L10,34 L13,22 L4,14 L16,14 Z"
      :stroke="strokeColor"
      stroke-width="2"
      stroke-linejoin="round"
      :fill="fillColor"
      fill-opacity="0.15"
    />

    <!-- Sternchen / Asterisk (*) -->
    <g v-else-if="variant === 'asterisk'" :stroke="strokeColor" stroke-width="2.5" stroke-linecap="round">
      <line x1="20" y1="5" x2="20" y2="35" />
      <line x1="7" y1="12" x2="33" y2="28" />
      <line x1="33" y1="12" x2="7" y2="28" />
      <line x1="10" y1="8" x2="30" y2="32" opacity="0.5" />
      <line x1="30" y1="8" x2="10" y2="32" opacity="0.5" />
    </g>

    <!-- Funkeln (4-zackig, diamond sparkle) -->
    <path
      v-else-if="variant === 'sparkle'"
      d="M20,2 Q22,15 38,20 Q22,25 20,38 Q18,25 2,20 Q18,15 20,2 Z"
      :stroke="strokeColor"
      stroke-width="2"
      stroke-linejoin="round"
      :fill="fillColor"
      fill-opacity="0.2"
    />

    <!-- Ausbruch / Burst (viele Strahlen) -->
    <g v-else-if="variant === 'burst'" :stroke="strokeColor" stroke-width="2" stroke-linecap="round">
      <line x1="20" y1="2" x2="20" y2="10" />
      <line x1="20" y1="30" x2="20" y2="38" />
      <line x1="2" y1="20" x2="10" y2="20" />
      <line x1="30" y1="20" x2="38" y2="20" />
      <line x1="7" y1="7" x2="12" y2="12" />
      <line x1="28" y1="28" x2="33" y2="33" />
      <line x1="33" y1="7" x2="28" y2="12" />
      <line x1="12" y1="28" x2="7" y2="33" />
      <circle cx="20" cy="20" r="4" :fill="fillColor" fill-opacity="0.3" />
    </g>
  </svg>
</template>
