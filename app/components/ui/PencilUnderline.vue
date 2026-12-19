<script setup lang="ts">
// Handgezeichnete Bleistift-Unterstreichung als SVG. Wellige, unregelmaessige
// Linie — wie mit dem Bleistift unter Text gezogen. Mehrere Varianten.
// Wird unter oder ueber ein Element gelegt (absolut positioniert).
const {
  variant = 'wave',
  tone = 'ochre',
} = defineProps<{
  variant?: 'wave' | 'double' | 'scribble' | 'loop'
  tone?: 'ink' | 'ochre' | 'terracotta' | 'cubist' | 'olive'
}>()

const strokeColor = computed(() => `var(--color-${tone})`)
</script>

<template>
  <svg
    viewBox="0 0 200 12"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    class="doodle-decor pointer-events-none h-3 w-full"
  >
    <!-- Einfaches Wellenmuster -->
    <path
      v-if="variant === 'wave'"
      d="M2,8 Q15,2 30,7 T60,6 T90,8 T120,5 T150,7 T180,6 T198,8"
      :stroke="strokeColor"
      stroke-width="3"
      stroke-linecap="round"
      fill="none"
    />

    <!-- Doppelte Linie (zwei uebereinander) -->
    <template v-else-if="variant === 'double'">
      <path
        d="M2,5 Q25,1 50,5 T100,4 T150,5 T198,4"
        :stroke="strokeColor"
        stroke-width="2.5"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M2,10 Q30,7 60,10 T120,9 T180,10 T198,9"
        :stroke="strokeColor"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        opacity="0.6"
      />
    </template>

    <!-- Kritzel-Linie (schnell hingekritzelt) -->
    <path
      v-else-if="variant === 'scribble'"
      d="M2,6 L10,3 L18,9 L28,4 L38,8 L48,2 L58,9 L68,5 L78,8 L88,3 L98,9 L108,4 L118,7 L128,2 L138,9 L148,5 L158,8 L168,3 L178,9 L188,4 L198,7"
      :stroke="strokeColor"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      fill="none"
    />

    <!-- Looping-Linie (mit Schlaufen) -->
    <path
      v-else-if="variant === 'loop'"
      d="M2,8 Q10,2 18,8 Q26,14 34,8 Q42,2 50,8 Q58,14 66,8 Q74,2 82,8 Q90,14 98,8 Q106,2 114,8 Q122,14 130,8 Q138,2 146,8 Q154,14 162,8 Q170,2 178,8 Q186,14 194,8 L198,8"
      :stroke="strokeColor"
      stroke-width="2.5"
      stroke-linecap="round"
      fill="none"
    />
  </svg>
</template>
