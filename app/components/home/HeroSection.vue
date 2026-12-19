<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

// Marquee-Listen als Semikolon-separierte Strings in den Locale-Dateien.
// Bewusst NICHT als JSON-Array mit tm()/rt(): tm() liefert im Dev-Server auf
// dem Server Strings, auf dem Client kompilierte AST-Objekte -> Hydration-
// Mismatch. Und NICHT Pipe-separiert: vue-i18n parst '|' als Plural-Form.
const marqueeItems = computed<string[]>(() => t('home.marquee').split(';'))
const marqueeItems2 = computed<string[]>(() => t('home.marquee2').split(';'))

// Headline wortweise zerlegt: jedes Wort ein ausgeschnittener Papier-Chip
// (Collage/Dada-Anmutung) mit leichter Schieflage und hartem Schatten.
// Hover auf die Headline setzt die Woerter gestaffelt gerade.
const titleWords = computed(() => t('home.heroTitle').split(' '))

// Chip-Farben je Wortposition: Papier-Toene als Grund, ein blauer
// Akzent-Chip in der Mitte, Kontur-Wort, letztes Wort als Ochre-Chip.
function chipClass(index: number, total: number): string {
  if (index === total - 1) return 'border-ink bg-ochre text-on-accent'
  if (index === 1) return 'border-ink bg-paper-deep text-transparent [-webkit-text-stroke:2px_var(--color-ink)]'
  if (index === 2 && total > 3) return 'border-ink bg-cubist text-on-accent'
  return 'border-ink bg-paper text-default'
}
</script>

<template>
  <section class="relative overflow-hidden">
    <!-- Dekorative Facetten und geometrisches Konfetti im Hintergrund
         (auf Mobile reduziert, damit nichts mit der Headline kollidiert) -->
    <FacetShapes class="absolute -right-12 -top-12 hidden w-64 rotate-12 opacity-80 sm:block" aria-hidden="true" />
    <FacetShapes
      variant="shard"
      class="absolute -bottom-10 -left-10 hidden w-48 -rotate-12 opacity-70 sm:block"
      aria-hidden="true"
    />
    <GeoConfetti />

    <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
      <div class="text-center md:text-left">
        <p class="inline-block -rotate-2 border-2 border-ink bg-ochre px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-on-accent shadow-hard-sm">
          {{ t('home.heroKicker') }}
        </p>
        <h1
          class="group mt-6 font-display text-4xl font-bold uppercase leading-[1.25] tracking-tight sm:text-7xl sm:leading-[1.12]"
          :aria-label="t('home.heroTitle')"
        >
          <span
            v-for="(word, index) in titleWords"
            :key="index"
            aria-hidden="true"
            class="word-chip mr-2 inline-block border-2 px-2 py-0.5 shadow-hard-sm transition-transform duration-300 ease-out motion-safe:group-hover:translate-y-0 motion-safe:group-hover:rotate-0 sm:mr-3 sm:px-3"
            :class="[
              chipClass(index, titleWords.length),
              // Wort-Schieflagen erst ab sm:, auf Mobile wuerden sie kollidieren
              index % 2 === 0 ? 'sm:rotate-[-2.5deg] sm:translate-y-1' : 'sm:rotate-[2deg] sm:-translate-y-1',
            ]"
            :style="{ transitionDelay: `${index * 45}ms` }"
          >{{ word }}</span>
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-lg text-muted md:mx-0">
          {{ t('home.heroText') }}
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
          <UButton
            :to="localePath({ name: 'projekte' })"
            :label="t('home.heroCtaProjects')"
            size="lg"
            icon="i-lucide-folder-kanban"
            class="border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:rotate-[-2deg] hover:shadow-hard"
          />
          <UButton
            :to="localePath({ name: 'kontakt' })"
            :label="t('home.heroCtaContact')"
            size="lg"
            variant="outline"
            icon="i-lucide-mail"
            class="border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:rotate-[2deg] hover:shadow-hard"
          />
        </div>
      </div>

      <CubistPortrait class="mx-auto w-full max-w-md drop-shadow-[10px_10px_0_var(--color-ink)]" />
    </div>

    <!-- Zwei gegenläufige Laufbänder: Ochre vorwärts, Terracotta rückwärts -->
    <MarqueeBand :items="marqueeItems" />
    <MarqueeBand :items="marqueeItems2" reverse tone="terracotta" />
  </section>
</template>
