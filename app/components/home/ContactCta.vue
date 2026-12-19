<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
    <div data-reveal class="rounded-2xl bg-elevated px-6 py-12 text-center sm:px-12">
      <h2 class="text-3xl font-bold">{{ t('home.ctaTitle') }}</h2>
      <p class="mx-auto mt-3 max-w-xl text-muted">{{ t('home.ctaText') }}</p>
      <MailButton :label="t('home.ctaButton')" size="lg" class="mt-6" />
    </div>
  </section>
</template>
