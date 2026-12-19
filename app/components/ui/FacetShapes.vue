<script setup lang="ts">
// Dekorative kubistische Facetten (eigene SVG-Kunst im Stil des Kubismus:
// geometrische Fragmente, mehrere Perspektiven, kräftige Ink-Konturen).
// Rein dekorativ: aria-hidden, pointer-events none. Position/Groesse/Drehung
// steuert die nutzende Komponente ueber class.
withDefaults(defineProps<{
  variant?: 'cluster' | 'shard'
}>(), {
  variant: 'cluster',
})
</script>

<template>
  <svg
    v-if="variant === 'cluster'"
    viewBox="0 0 200 200"
    fill="none"
    aria-hidden="true"
    class="facet-decor pointer-events-none"
  >
    <polygon
      points="20,60 90,20 110,90 45,110"
      fill="var(--color-ochre)"
      stroke="var(--color-ink)"
      stroke-width="4"
    />
    <polygon
      points="110,90 180,50 190,130 130,150"
      fill="var(--color-cubist)"
      stroke="var(--color-ink)"
      stroke-width="4"
    />
    <polygon
      points="45,110 110,90 130,150 70,180"
      fill="var(--color-terracotta)"
      stroke="var(--color-ink)"
      stroke-width="4"
    />
    <polygon
      points="130,150 190,130 160,190"
      fill="var(--color-olive)"
      stroke="var(--color-ink)"
      stroke-width="4"
    />
    <circle cx="55" cy="45" r="14" fill="var(--color-paper)" stroke="var(--color-ink)" stroke-width="4" />
  </svg>

  <svg
    v-else
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    class="facet-decor pointer-events-none"
  >
    <polygon
      points="10,10 110,30 60,110"
      fill="var(--color-terracotta)"
      stroke="var(--color-ink)"
      stroke-width="4"
    />
    <polygon
      points="10,10 60,110 20,90"
      fill="var(--color-ochre)"
      stroke="var(--color-ink)"
      stroke-width="4"
    />
  </svg>
</template>
