<script setup lang="ts">
// Handgezeichneter Bleistift-Kreis/Ellipse zum Hervorheben.
// Unregelmaessige, leicht ueberschiessende Linie — wie schnell mit dem
// Bleistift um etwas gemalt. Rein dekorativ (aria-hidden).
const {
  tone = 'ochre',
  variant = 'ellipse',
} = defineProps<{
  tone?: 'ink' | 'ochre' | 'terracotta' | 'cubist' | 'olive'
  variant?: 'circle' | 'ellipse' | 'double'
}>()

const strokeColor = computed(() => `var(--color-${tone})`)
</script>

<template>
  <svg
    viewBox="0 0 120 80"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    class="doodle-decor pointer-events-none absolute inset-0 h-full w-full"
  >
    <!-- Einzelner unregelmaessiger Kreis -->
    <path
      v-if="variant === 'circle'"
      d="M60,5 Q95,3 110,25 Q118,45 105,65 Q85,78 55,75 Q25,78 10,60 Q2,40 12,20 Q30,5 60,5 Q90,8 108,30"
      :stroke="strokeColor"
      stroke-width="2.5"
      stroke-linecap="round"
      fill="none"
    />

    <!-- Ellipse (breiter als hoch) -->
    <path
      v-else-if="variant === 'ellipse'"
      d="M55,8 Q100,5 112,30 Q118,55 95,70 Q60,78 25,70 Q5,55 8,30 Q15,8 55,8 Q95,10 110,35"
      :stroke="strokeColor"
      stroke-width="2.5"
      stroke-linecap="round"
      fill="none"
    />

    <!-- Doppelte Linie (zweimal umkreist) -->
    <template v-else-if="variant === 'double'">
      <path
        d="M55,8 Q100,5 112,30 Q118,55 95,70 Q60,78 25,70 Q5,55 8,30 Q15,8 55,8"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M58,12 Q95,10 105,32 Q110,52 90,65 Q58,72 28,65 Q12,52 14,32 Q20,12 58,12"
        :stroke="strokeColor"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        opacity="0.55"
      />
    </template>
  </svg>
</template>
