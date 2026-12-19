<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="relative mx-auto max-w-6xl px-4 pb-20 sm:px-6">
    <GeoConfetti />
    <div
      data-reveal
      class="relative -rotate-2 overflow-hidden border-2 border-ink bg-terracotta px-6 py-12 text-center shadow-hard-lg transition-transform duration-300 hover:rotate-0 sm:px-12"
    >
      <FacetShapes
        variant="shard"
        class="absolute -left-6 -top-6 w-28 -rotate-12 opacity-80"
        aria-hidden="true"
      />
      <FacetShapes
        class="absolute -bottom-10 -right-10 w-40 rotate-12 opacity-80"
        aria-hidden="true"
      />

      <h2 class="relative font-display text-3xl font-bold uppercase tracking-tight text-on-accent [text-shadow:3px_3px_0_var(--color-ink)] sm:text-4xl">
        {{ t('home.ctaTitle') }}
      </h2>
      <p class="relative mx-auto mt-3 max-w-xl text-on-accent/90">
        {{ t('home.ctaText') }}
      </p>
      <MailButton :label="t('home.ctaButton')" size="lg" class="relative mt-6" />
    </div>
  </section>
</template>
