<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="border-y-2 border-ink bg-paper-deep">
    <div class="relative mx-auto max-w-6xl overflow-hidden px-4 py-16 sm:px-6">
      <FacetShapes
        variant="shard"
        class="absolute -right-8 top-1/2 hidden w-40 -translate-y-1/2 rotate-12 opacity-60 lg:block"
        aria-hidden="true"
      />

      <div
        data-reveal
        class="paper-texture relative max-w-3xl -rotate-2 border-2 border-ink bg-paper p-8 shadow-hard transition-transform duration-300 hover:rotate-0"
      >
        <TapeStrip tone="cubist" rotate="right" position="top-right" />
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
        <!-- Bleistift-Notiz in der Ecke -->
        <PencilNote
          :text="t('home.aboutPencilNote')"
          tone="cubist"
          size="sm"
          rotate="right"
          class="absolute -bottom-8 right-4 hidden lg:inline-block"
        />
      </div>
    </div>
  </section>
</template>
