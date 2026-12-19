<script setup lang="ts">
// Kubistisches Portrait: das Foto in geometrische Facetten zerlegt, jede
// Facette mit eigener Lichtstimmung und leichter Versetzung — mehrere
// Perspektiven gleichzeitig, wie in der kubistischen Malerei.
// Eigene Kunst im Stil des Kubismus, kein reproduziertes Werk.
// Technik: alle Facetten teilen sich dasselbe Hintergrundbild (deckend
// ausgerichtet), clip-path zerlegt es, CSS-Variablen steuern die Versetzung.
// Hover richtet die Facetten auf (nur mit motion-safe). Ohne JS, SSR-sicher.
withDefaults(defineProps<{
  alt?: string
  src?: string
}>(), {
  alt: 'Adrian Germeck — kubistisches Portrait',
  src: '/images/me/outside-square.jpg',
})

interface Shard {
  id: string
  clip: string
  filter: string
  rotate: string
  x: string
  y: string
}

const shards: Shard[] = [
  {
    id: 'top-left',
    clip: 'polygon(0% 0%, 55% 0%, 35% 45%, 0% 60%)',
    filter: 'none',
    rotate: '-2.5deg',
    x: '-4px',
    y: '-3px',
  },
  {
    id: 'top-right',
    clip: 'polygon(55% 0%, 100% 0%, 100% 35%, 60% 30%, 35% 45%)',
    filter: 'sepia(0.35) saturate(1.3)',
    rotate: '2deg',
    x: '5px',
    y: '-4px',
  },
  {
    id: 'bottom-left',
    clip: 'polygon(0% 60%, 35% 45%, 45% 100%, 0% 100%)',
    filter: 'hue-rotate(-10deg) brightness(1.05)',
    rotate: '1.5deg',
    x: '-5px',
    y: '4px',
  },
  {
    id: 'right',
    clip: 'polygon(35% 45%, 60% 30%, 100% 35%, 100% 100%, 45% 100%)',
    filter: 'contrast(1.05) saturate(0.8)',
    rotate: '-1.5deg',
    x: '4px',
    y: '3px',
  },
  {
    // Kleine Ochre-Facette als "andere perspective" ueber dem Gesicht.
    id: 'accent',
    clip: 'polygon(58% 28%, 82% 52%, 46% 62%)',
    filter: 'sepia(1) hue-rotate(-18deg) saturate(2.2) brightness(1.1)',
    rotate: '4deg',
    x: '6px',
    y: '-2px',
  },
]
</script>

<template>
  <div
    class="group relative aspect-square w-full"
    role="img"
    :aria-label="alt"
  >
    <div
      v-for="shard in shards"
      :key="shard.id"
      aria-hidden="true"
      class="absolute inset-0 rotate-[var(--shard-r)] translate-x-[var(--shard-x)] translate-y-[var(--shard-y)] bg-cover bg-center transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-0 motion-safe:group-hover:translate-y-0 motion-safe:group-hover:rotate-0"
      :style="{
        backgroundImage: `url(${src})`,
        clipPath: shard.clip,
        filter: shard.filter,
        '--shard-r': shard.rotate,
        '--shard-x': shard.x,
        '--shard-y': shard.y,
      }"
    />

    <!-- Konturlinien entlang der Facettenkanten -->
    <svg
      class="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points="55,0 35,45 0,60"
        fill="none"
        stroke="var(--color-ink)"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
      />
      <polyline
        points="35,45 60,30 100,35"
        fill="none"
        stroke="var(--color-ink)"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
      />
      <polyline
        points="35,45 45,100"
        fill="none"
        stroke="var(--color-ink)"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
      />
      <polyline
        points="60,30 58,28 82,52 46,62 35,45"
        fill="none"
        stroke="var(--color-ink)"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
      />
    </svg>

    <!-- Rahmen als kräftige Ink-Kontur -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 border-2 border-ink"
    />
  </div>
</template>
