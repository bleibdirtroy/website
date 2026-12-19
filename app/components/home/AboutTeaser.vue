<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="border-y border-default bg-elevated/50">
    <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div data-reveal class="max-w-3xl">
        <SectionHeading :title="t('home.aboutTitle')" />
        <p class="text-lg text-muted">{{ t('home.aboutText') }}</p>
        <UButton
          :to="localePath({ name: 'ueber-mich' })"
          :label="t('home.aboutCta')"
          variant="outline"
          class="mt-6"
          icon="i-lucide-arrow-right"
          trailing
        />
      </div>
    </div>
  </section>
</template>
