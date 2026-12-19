<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="border-y-2 border-ink bg-paper-deep">
    <div class="relative mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:px-6">
      <GeoConfetti />
      <FacetShapes
        variant="shard"
        class="absolute -right-8 top-1/2 hidden w-40 -translate-y-1/2 rotate-12 opacity-60 lg:block"
        aria-hidden="true"
      />

      <div
        data-reveal
        class="relative max-w-3xl -rotate-2 border-2 border-ink bg-paper p-8 shadow-hard transition-transform duration-300 hover:rotate-0"
      >
        <SectionHeading :title="t('home.aboutTitle')" class="mb-6" />
        <p class="text-lg text-muted">{{ t('home.aboutText') }}</p>
        <UButton
          :to="localePath({ name: 'ueber-mich' })"
          :label="t('home.aboutCta')"
          variant="outline"
          class="mt-6 border-2 border-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard"
          icon="i-lucide-arrow-right"
          trailing
        />
      </div>
    </div>
  </section>
</template>
