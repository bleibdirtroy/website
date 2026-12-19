<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const marqueeItems = computed(() => t('home.marquee').split('|'))

// Headline wortweise zerlegt: jedes Wort eine eigene "Facette" mit leichter
// Schieflage. Zweites Wort in Terracotta mit Ink-Schatten (statt Outline —
// besser lesbar), letztes in Ochre. Hover setzt die Woerter zusammen.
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
    <!-- Bleistift-Kritzelei als Hintergrund-Akzent -->
    <FacetShapes
      variant="scribble"
      class="absolute left-1/4 top-20 hidden w-24 -rotate-6 opacity-30 lg:block"
      aria-hidden="true"
    />

    <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
      <div class="text-center md:text-left">
        <p class="inline-block -rotate-2 border-2 border-ink bg-ochre px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-on-accent shadow-hard-sm">
          {{ t('home.heroKicker') }}
        </p>
        <div class="relative mt-6 inline-block">
          <h1
            class="group font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight [text-shadow:6px_6px_0_var(--color-ochre)] sm:text-7xl"
            :aria-label="t('home.heroTitle')"
          >
            <span
              v-for="(word, index) in titleWords"
              :key="index"
              aria-hidden="true"
              class="inline-block transition-transform duration-300 ease-out motion-safe:group-hover:translate-y-0 motion-safe:group-hover:rotate-0"
              :class="[
                index % 2 === 0 ? 'rotate-[-2deg] translate-y-1' : 'rotate-[1.5deg] -translate-y-1',
                index === 1 ? 'text-terracotta [text-shadow:3px_3px_0_var(--color-ink)]' : '',
                index === titleWords.length - 1 ? 'text-ochre' : '',
              ]"
              :style="{ transitionDelay: `${index * 45}ms` }"
            >{{ word }}&nbsp;</span>
          </h1>
          <!-- Handgezeichnete Unterstreichung unter der Headline -->
          <PencilUnderline
            variant="wave"
            tone="terracotta"
            class="absolute -bottom-3 left-0 w-full"
          />
          <!-- Kleiner Funkeln-Stern an der Headline -->
          <DoodleStar
            variant="sparkle"
            tone="ochre"
            class="absolute -right-8 -top-2 hidden h-6 w-6 rotate-12 lg:block"
          />
        </div>
        <p class="mx-auto mt-6 max-w-xl text-lg text-muted md:mx-0">
          {{ t('home.heroText') }}
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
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

          <!-- Bleistift-Pfeil mit Notiz zum Kontakt-Button -->
          <div class="relative hidden lg:block">
            <DoodleArrow variant="hook" tone="terracotta" class="absolute -left-10 -top-8 h-10 w-14 -scale-x-100" />
            <PencilNote :text="t('home.heroPencilNote')" tone="terracotta" size="sm" rotate="right" class="absolute -left-24 -top-14 whitespace-nowrap" />
          </div>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-md">
        <CubistPortrait class="w-full drop-shadow-[10px_10px_0_var(--color-ink)]" />
        <!-- Bleistift-Notiz beim Portrait -->
        <PencilNote
          :text="t('home.heroPortraitNote')"
          tone="cubist"
          size="md"
          rotate="left"
          class="absolute -bottom-10 -left-4 hidden lg:inline-block"
        />
        <DoodleArrow
          variant="curved"
          tone="cubist"
          class="absolute -bottom-8 -left-2 hidden h-12 w-20 -scale-x-100 lg:block"
        />
        <!-- Funkeln-Deko um das Portrait -->
        <DoodleStar variant="sparkle" tone="ochre" class="absolute -right-6 -top-4 h-8 w-8 rotate-12" />
        <DoodleStar variant="asterisk" tone="terracotta" class="absolute -left-8 top-1/3 h-6 w-6 -rotate-12" />
        <DoodleStar variant="burst" tone="cubist" class="absolute -bottom-2 -right-4 hidden h-5 w-5 rotate-45 lg:block" />
      </div>
    </div>

    <MarqueeBand :items="marqueeItems" />
  </section>
</template>
