<script setup lang="ts">
// Kubistisches Portrait als ECHTES Bruchglas: 13 Facetten, die die Bildflaeche
// vollstaendig und Ueberlappungsfrei kacheln (jedes Pixel liegt in genau einem
// Splitter, gemeinsame Kanten sind deckungsgleich). Beim Auseinanderfliegen
// entstehen so echte Fugen statt doppelter Bildbereiche; der dunkle
// Riss-Grund (.cubist-portrait::before in main.css) laesst sie als tiefe
// Bruchlinien wirken.
// Eigene Kunst im Stil des Kubismus, kein reproduziertes Werk.
// Technik: alle Facetten teilen sich dasselbe Hintergrundbild (deckend
// ausgerichtet), clip-path zerlegt es, CSS-Variablen steuern die Versetzung.
// Zusammengefuegt wird gestaffelt auf zwei Wegen:
// - Desktop (Hover-faehig): rein per CSS ueber group-hover (siehe Template).
// - Touch-Geraete (hover: none): per Scroll-Fortschritt — je weiter das
//   Portrait beim Scrollen ins Sichtfeld faehrt, desto mehr setzen sich die
//   Splitter zusammen (CSS-Variable --assemble je Splitter, 0..1).
//   Bei prefers-reduced-motion wird statisch das fertige Bild gezeigt.
// SSR-sicher: die Scroll-Logik laeuft erst in onMounted (nur clientseitig).
withDefaults(defineProps<{
  alt?: string
  src?: string
}>(), {
  alt: 'Adrian Germeck — kubistisches Portrait',
  src: '/images/me/messe-square.jpg',
})

interface Shard {
  id: string
  clip: string
  filter: string
  rotate: string
  x: string
  y: string
  delay: number
  bg?: string
  blend?: string
}

// Die clip-Polygone kacheln das 100x100-Quadrat exakt (Kanten paarweise
// deckungsgleich, Rand vollstaendig abgedeckt) — wie echte Glassplitter.
const shards: Shard[] = [
  {
    // 1a: Ecke oben links
    id: 'corner-top-left',
    clip: 'polygon(0% 0%, 38% 0%, 0% 28%)',
    filter: 'none',
    rotate: '-9deg',
    x: '-20px',
    y: '-16px',
    delay: 0,
  },
  {
    // 1b: Dreieck links oben
    id: 'triangle-left-top',
    clip: 'polygon(38% 0%, 35% 32%, 0% 28%)',
    filter: 'brightness(1.15)',
    rotate: '7deg',
    x: '-14px',
    y: '-10px',
    delay: 70,
  },
  {
    // 2a: Dreieck oben mitte-rechts (Duotone Blau)
    id: 'triangle-top-center-right',
    clip: 'polygon(38% 0%, 72% 0%, 62% 38%)',
    filter: 'none',
    rotate: '-8deg',
    x: '10px',
    y: '-22px',
    delay: 140,
    bg: 'var(--color-cubist)',
    blend: 'multiply',
  },
  {
    // 2b: Dreieck oben mitte-links
    id: 'triangle-top-center-left',
    clip: 'polygon(38% 0%, 62% 38%, 35% 32%)',
    filter: 'contrast(1.1)',
    rotate: '6deg',
    x: '-8px',
    y: '-18px',
    delay: 210,
  },
  {
    // 3a: Ecke oben rechts
    id: 'corner-top-right',
    clip: 'polygon(72% 0%, 100% 0%, 100% 32%)',
    filter: 'none',
    rotate: '10deg',
    x: '22px',
    y: '-14px',
    delay: 280,
  },
  {
    // 3b: Dreieck rechts oben (Duotone Terracotta)
    id: 'triangle-right-top',
    clip: 'polygon(72% 0%, 100% 32%, 62% 38%)',
    filter: 'none',
    rotate: '-7deg',
    x: '16px',
    y: '-8px',
    delay: 350,
    bg: 'var(--color-terracotta)',
    blend: 'multiply',
  },
  {
    // 4: Fuenfeck rechts mitte
    id: 'pentagon-right-middle',
    clip: 'polygon(100% 32%, 100% 68%, 78% 72%, 48% 62%, 62% 38%)',
    filter: 'contrast(1.05) brightness(1.02)',
    rotate: '5deg',
    x: '24px',
    y: '6px',
    delay: 60,
  },
  {
    // 5a: Zentral-Viereck (Duotone Ochre)
    id: 'quad-center',
    clip: 'polygon(35% 32%, 62% 38%, 48% 62%, 22% 55%)',
    filter: 'none',
    rotate: '-10deg',
    x: '-10px',
    y: '14px',
    delay: 130,
    bg: 'var(--color-ochre)',
    blend: 'multiply',
  },
  {
    // 5b: Fuenfeck unten links
    id: 'pentagon-bottom-left',
    clip: 'polygon(22% 55%, 48% 62%, 30% 100%, 0% 100%, 0% 62%)',
    filter: 'brightness(0.95)',
    rotate: '8deg',
    x: '-22px',
    y: '18px',
    delay: 200,
  },
  {
    // 6: Viereck unten mitte (Duotone Oliv)
    id: 'quad-bottom-center',
    clip: 'polygon(48% 62%, 30% 100%, 64% 100%, 78% 72%)',
    filter: 'none',
    rotate: '-6deg',
    x: '8px',
    y: '24px',
    delay: 270,
    bg: 'var(--color-olive)',
    blend: 'multiply',
  },
  {
    // 7a: Ecke unten rechts
    id: 'corner-bottom-right',
    clip: 'polygon(100% 68%, 100% 100%, 64% 100%)',
    filter: 'none',
    rotate: '9deg',
    x: '20px',
    y: '20px',
    delay: 340,
  },
  {
    // 7b: Dreieck rechts unten
    id: 'triangle-right-bottom',
    clip: 'polygon(100% 68%, 64% 100%, 78% 72%)',
    filter: 'sepia(0.45)',
    rotate: '-11deg',
    x: '14px',
    y: '12px',
    delay: 410,
  },
  {
    // 8: Viereck links mitte (Duotone Blau)
    id: 'quad-left-middle',
    clip: 'polygon(0% 28%, 35% 32%, 22% 55%, 0% 62%)',
    filter: 'none',
    rotate: '6deg',
    x: '-24px',
    y: '4px',
    delay: 170,
    bg: 'var(--color-cubist)',
    blend: 'multiply',
  },
]

// --- Scroll-gesteuertes Zusammenfuegen (nur Touch-Geraete) ---
// Desktop mit Hover bleibt beim rein CSS-basierten group-hover (Template).
const root = ref<HTMLElement | null>(null)
// true, wenn die Splitter per Scroll-Fortschritt statt per Hover gesteuert
// werden; schaltet die CSS-Transitions ab (direkte Scroll-Abbildung).
const scrollControl = ref(false)
// Deckkraft der Konturlinien im Scroll-Modus (0..1).
const linesProgress = ref(0)

let removeListeners: (() => void) | null = null

onMounted(() => {
  const el = root.value
  if (!el) return
  // Nur Geraete ohne Hover (Touch): Desktop behaelt das Hover-Verhalten.
  if (!window.matchMedia('(hover: none)').matches) return

  const shardEls = Array.from(el.querySelectorAll<HTMLElement>('.portrait-shard'))
  scrollControl.value = true

  // Reduced Motion: fertiges Bild statisch zeigen, keine Scroll-Animation.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    linesProgress.value = 1
    shardEls.forEach((s) => s.style.setProperty('--assemble', '1'))
    return
  }

  const update = () => {
    const rect = el.getBoundingClientRect()
    const vh = window.innerHeight
    // Fortschritt 0..1: startet, wenn die Oberkante des Portraits bei 90 %
    // der Viewport-Hoehe steht (gerade ins Bild gefahren), fertig bei 35 %.
    const p = Math.min(1, Math.max(0, (vh * 0.9 - rect.top) / (vh * 0.55)))
    shardEls.forEach((s) => {
      // Gestaffelt wie beim Hover: Splitter mit groesserem Delay starten
      // erst bei hoeherem Gesamtfortschritt.
      const d = Number(s.dataset.delay ?? 0) / 410
      const sp = Math.min(1, Math.max(0, (p - d * 0.35) / 0.65))
      s.style.setProperty('--assemble', sp.toFixed(3))
    })
    linesProgress.value = p
  }

  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update, { passive: true })
  removeListeners = () => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
  }
})

onBeforeUnmount(() => removeListeners?.())

</script>

<template>
  <div
    ref="root"
    class="cubist-portrait group relative aspect-square w-full [--shard-spread:0.45] sm:[--shard-spread:1]"
    role="img"
    :aria-label="alt"
  >
    <!-- Schwebende Dreiecke um den Rahmen -->
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      class="portrait-float pointer-events-none absolute -left-7 -top-7 h-12 w-12 motion-safe:animate-[cubist-float_7s_ease-in-out_infinite_alternate]"
    >
      <polygon points="2,22 12,2 22,22" fill="var(--color-ochre)" stroke="var(--color-ink)" stroke-width="2.5" />
    </svg>
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      class="portrait-float pointer-events-none absolute -bottom-6 -right-6 h-10 w-10 motion-safe:animate-[cubist-float_9s_ease-in-out_infinite_alternate] [animation-delay:1.2s]"
    >
      <polygon points="2,2 22,2 12,22" fill="var(--color-terracotta)" stroke="var(--color-ink)" stroke-width="2.5" />
    </svg>

    <div
      v-for="shard in shards"
      :key="shard.id"
      aria-hidden="true"
      :data-delay="shard.delay"
      class="portrait-shard absolute inset-0 rotate-[var(--shard-r)] translate-x-[var(--shard-x)] translate-y-[var(--shard-y)] bg-cover bg-center motion-safe:group-hover:translate-x-0 motion-safe:group-hover:translate-y-0 motion-safe:group-hover:rotate-0"
      :class="scrollControl ? '' : 'transition-transform duration-500 ease-out'"
      :style="{
        backgroundImage: `url(${src})`,
        clipPath: shard.clip,
        filter: shard.filter,
        backgroundColor: shard.bg || 'transparent',
        backgroundBlendMode: shard.blend || 'normal',
        // Im Scroll-Modus keine Transition/Delay: der Fortschritt wird
        // direkt aus der Scrollposition abgebildet.
        transitionDelay: scrollControl ? '0ms' : `${shard.delay}ms`,
        // Streuung ueber --shard-spread skalierbar (auf Mobile reduziert,
        // damit die Splitter nicht aus dem Viewport fliegen). --assemble
        // (0..1, nur per JS auf Touch-Geraeten gesetzt) fuehrt die Splitter
        // zusammen; auf Desktop bleibt er 0 und group-hover uebernimmt.
        '--shard-r': `calc(${shard.rotate} * var(--shard-spread, 1) * (1 - var(--assemble, 0)))`,
        '--shard-x': `calc(${shard.x} * var(--shard-spread, 1) * (1 - var(--assemble, 0)))`,
        '--shard-y': `calc(${shard.y} * var(--shard-spread, 1) * (1 - var(--assemble, 0)))`,
      }"
    />

    <!-- Konturlinien entlang der Bruchkanten; sie blenden erst ein, wenn die
         Splitter zusammengefuegt sind (dann liegen sie exakt auf den Kanten). -->
    <svg
      class="portrait-lines pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 motion-safe:group-hover:opacity-100"
      :style="scrollControl ? { opacity: linesProgress, transition: 'none' } : undefined"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline points="38,0 35,32 22,55 0,62" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="0,28 35,32" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="38,0 62,38" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="38,0 0,28" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="72,0 62,38 48,62 30,100" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="35,32 62,38" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="72,0 100,32" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="100,32 62,38" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="100,68 78,72 48,62" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="48,62 22,55" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="64,100 78,72" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
      <polyline points="100,68 64,100" fill="none" stroke="var(--color-ink)" stroke-width="2" vector-effect="non-scaling-stroke" />
    </svg>

    <!-- Rahmen als kräftige Ink-Kontur -->
    <div
      aria-hidden="true"
      class="portrait-frame pointer-events-none absolute inset-0 border-4 border-ink"
    />
  </div>
</template>
