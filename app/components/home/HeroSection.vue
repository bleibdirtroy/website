<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const marqueeItems = computed(() => t('home.marquee').split('|'))

// Headline wortweise zerlegt: jedes Wort eine eigene "Facette" mit leichter
// Schieflage; das zweite Wort als Kontur-Schrift, das letzte in Ochre.
// Hover auf die Headline setzt die Woerter zusammen (gestaffelt).
const titleWords = computed(() => t('home.heroTitle').split(' '))
</script>

<template>
  <section class="relative overflow-hidden">
    <!-- Dekorative Facetten im Hintergrund -->
    <FacetShapes class="absolute -right-12 -top-12 w-64 rotate-12 opacity-80" aria-hidden="true" />
    <FacetShapes
      variant="shard"
      class="absolute -bottom-10 -left-10 w-48 -rotate-12 opacity-70"
      aria-hidden="true"
    />

    <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
      <div class="text-center md:text-left">
        <p class="inline-block -rotate-2 border-2 border-ink bg-ochre px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-on-accent shadow-hard-sm">
          {{ t('home.heroKicker') }}
        </p>
        <h1
          class="group mt-6 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight [text-shadow:6px_6px_0_var(--color-ochre)] sm:text-7xl"
          :aria-label="t('home.heroTitle')"
        >
          <span
            v-for="(word, index) in titleWords"
            :key="index"
            aria-hidden="true"
            class="inline-block transition-transform duration-300 ease-out motion-safe:group-hover:translate-y-0 motion-safe:group-hover:rotate-0"
            :class="[
              index % 2 === 0 ? 'rotate-[-2.5deg] translate-y-1' : 'rotate-[2deg] -translate-y-1',
              index === 1 ? 'text-transparent [-webkit-text-stroke:2px_var(--color-ink)]' : '',
              index === titleWords.length - 1 ? 'text-ochre' : '',
            ]"
            :style="{ transitionDelay: `${index * 45}ms` }"
          >{{ word }}&nbsp;</span>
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

    <MarqueeBand :items="marqueeItems" />
  </section>
</template>
