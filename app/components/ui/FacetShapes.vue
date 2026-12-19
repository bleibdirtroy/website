<script setup lang="ts">
// Dekorative kubistische Facetten (eigene SVG-Kunst im Stil des Kubismus:
// geometrische Fragmente, mehrere Perspektiven, kräftige Ink-Konturen).
// Rein dekorativ: aria-hidden, pointer-events none. Position/Groesse/Drehung
// steuert die nutzende Komponente ueber class.
// Varianten: cluster, shard, scribble (Bleistift-Kritzelei), crosshatch (Schraffur).
// Wrapper-Div als singoloot, damit class/attrs vom Parent vererbt werden.
const { variant = 'cluster' } = defineProps<{
  variant?: 'cluster' | 'shard' | 'scribble' | 'crosshatch'
}>()
</script>

<template>
  <div class="facet-decor pointer-events-none" aria-hidden="true">
    <svg
      v-if="variant === 'cluster'"
      viewBox="0 0 200 200"
      fill="none"
      class="h-full w-full"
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
      v-else-if="variant === 'shard'"
      viewBox="0 0 120 120"
      fill="none"
      class="h-full w-full"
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

    <!-- Bleistift-Kritzelei: lose, ueberschneidende Linien wie schnell hingekritzelt -->
    <svg
      v-else-if="variant === 'scribble'"
      viewBox="0 0 120 120"
      fill="none"
      class="h-full w-full"
    >
      <path
        d="M10,30 Q30,10 50,35 T90,25 Q110,40 95,60 T70,90 Q50,110 30,85 T15,50 Q5,35 25,20"
        stroke="var(--color-ink)"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M20,50 Q40,30 60,55 T95,45 Q110,65 85,80 T55,95 Q35,100 25,75 T20,50"
        stroke="var(--color-ochre)"
        stroke-width="2"
        stroke-linecap="round"
        fill="none"
        opacity="0.6"
      />
      <circle cx="45" cy="45" r="3" fill="var(--color-terracotta)" opacity="0.7" />
      <circle cx="80" cy="70" r="2" fill="var(--color-cubist)" opacity="0.7" />
    </svg>

    <!-- Kreuzschraffur-Dreieck: geometrische Form mit Bleistift-Schraffur-Fuellung -->
    <svg
      v-else-if="variant === 'crosshatch'"
      viewBox="0 0 120 120"
      fill="none"
      class="h-full w-full"
    >
      <defs>
        <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-ink)" stroke-width="1" opacity="0.3" />
        </pattern>
        <pattern id="hatch2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-ink)" stroke-width="1" opacity="0.3" />
        </pattern>
      </defs>
      <polygon
        points="20,20 100,30 60,100"
        fill="url(#hatch)"
        stroke="var(--color-ink)"
        stroke-width="3"
      />
      <polygon
        points="20,20 60,100 15,80"
        fill="url(#hatch2)"
        stroke="var(--color-ink)"
        stroke-width="3"
      />
      <polygon
        points="60,100 100,30 95,85"
        fill="var(--color-ochre)"
        fill-opacity="0.3"
        stroke="var(--color-ink)"
        stroke-width="3"
      />
    </svg>
  </div>
</template>
