<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const marqueeItems = computed(() => t('home.marquee').split('|'))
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
        <h1 class="mt-6 font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight [text-shadow:4px_4px_0_var(--color-ochre)] sm:text-7xl">
          {{ t('home.heroTitle') }}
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
            class="border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
          />
          <UButton
            :to="localePath({ name: 'kontakt' })"
            :label="t('home.heroCtaContact')"
            size="lg"
            variant="outline"
            icon="i-lucide-mail"
            class="border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
          />
        </div>
      </div>

      <CubistPortrait class="mx-auto w-full max-w-md drop-shadow-[6px_6px_0_var(--color-ink)]" />
    </div>

    <MarqueeBand :items="marqueeItems" />
  </section>
</template>
