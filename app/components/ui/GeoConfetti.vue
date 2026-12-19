<script setup lang="ts">
// Geometrisches Konfetti: gestreute Formen (Kreis, Ring, Quadrat, Dreieck,
// Kreuz, Halbkreis, Zickzack) in der kubistischen Palette mit Ink-Kontur.
// Rein dekorativ (aria-hidden, pointer-events-none), schwebt langsam mit
// motion-safe — bei prefers-reduced-motion steht alles still.
// Im Normalmodus wird die gesamte Komponente per CSS ausgeblendet
// (.geo-confetti in main.css). Einzelne Formen sind auf Mobile ausgeblendet
// (hidden sm:block), damit kleine Viewports nicht überlaufen.
// Positionen in % des umschließenden (relative positionierten) Containers.
interface Shape {
  kind: 'circle' | 'ring' | 'square' | 'triangle' | 'plus' | 'half' | 'zigzag'
  color: string
  size: string
  top: string
  left?: string
  right?: string
  rotate: string
  duration: string
  delay: string
  mobile?: boolean
}

const shapes: Shape[] = [
  { kind: 'circle', color: 'var(--color-ochre)', size: 'w-10 h-10', top: '8%', left: '4%', rotate: '0deg', duration: '9s', delay: '0s', mobile: true },
  { kind: 'ring', color: 'var(--color-cubist)', size: 'w-14 h-14', top: '14%', right: '6%', rotate: '0deg', duration: '11s', delay: '1.2s' },
  { kind: 'square', color: 'var(--color-terracotta)', size: 'w-8 h-8', top: '38%', left: '2%', rotate: '18deg', duration: '8s', delay: '0.6s', mobile: true },
  { kind: 'triangle', color: 'var(--color-olive)', size: 'w-12 h-12', top: '55%', right: '3%', rotate: '-14deg', duration: '10s', delay: '2s' },
  { kind: 'plus', color: 'var(--color-ochre)', size: 'w-9 h-9', top: '70%', left: '6%', rotate: '12deg', duration: '12s', delay: '0.3s' },
  { kind: 'half', color: 'var(--color-cubist)', size: 'w-12 h-6', top: '82%', right: '8%', rotate: '-20deg', duration: '9s', delay: '1.6s', mobile: true },
  { kind: 'zigzag', color: 'var(--color-terracotta)', size: 'w-16 h-4', top: '30%', right: '12%', rotate: '8deg', duration: '13s', delay: '0.9s' },
  { kind: 'circle', color: 'var(--color-terracotta)', size: 'w-6 h-6', top: '60%', left: '10%', rotate: '0deg', duration: '7s', delay: '2.4s' },
]
</script>

<template>
  <div class="geo-confetti pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <svg
      v-for="(shape, index) in shapes"
      :key="index"
      viewBox="0 0 24 24"
      class="absolute motion-safe:animate-[cubist-float_var(--float-duration)_ease-in-out_infinite_alternate]"
      :class="[shape.size, shape.mobile ? '' : 'hidden sm:block']"
      :style="{
        top: shape.top,
        left: shape.left,
        right: shape.right,
        rotate: shape.rotate,
        '--float-duration': shape.duration,
        animationDelay: shape.delay,
      }"
    >
      <circle v-if="shape.kind === 'circle'" cx="12" cy="12" r="9" :fill="shape.color" stroke="var(--color-ink)" stroke-width="2" />
      <circle v-else-if="shape.kind === 'ring'" cx="12" cy="12" r="8" fill="none" :stroke="shape.color" stroke-width="4" />
      <rect v-else-if="shape.kind === 'square'" x="4" y="4" width="16" height="16" :fill="shape.color" stroke="var(--color-ink)" stroke-width="2" />
      <polygon v-else-if="shape.kind === 'triangle'" points="12,3 22,21 2,21" :fill="shape.color" stroke="var(--color-ink)" stroke-width="2" />
      <path v-else-if="shape.kind === 'plus'" d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" :fill="shape.color" stroke="var(--color-ink)" stroke-width="2" />
      <path v-else-if="shape.kind === 'half'" d="M2 12a10 10 0 0 1 20 0z" :fill="shape.color" stroke="var(--color-ink)" stroke-width="2" />
      <polyline v-else points="2,16 7,8 12,16 17,8 22,16" fill="none" :stroke="shape.color" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </div>
</template>
